import assert from "node:assert/strict";
import { test } from "node:test";
import { loadExtension } from "../../src/testing/index.ts";

const baseManifest = {
  id: "local.test.sdkv2",
  name: "SDK v2 Test",
  version: "1.0.0",
  adanotchVersion: ">=0.3.2",
  main: "dist/index.js",
  slots: ["compact", "expanded"],
  permissions: ["shelf.add", "notes.append", "calendar.write", "files.drop"],
};

test("shelf, notes, and calendar.createEvent require their permissions and call the host", async () => {
  const script = `
    AdanotchKit.activity({
      async onAction(action) {
        if (action === "shelf") {
          await AdanotchKit.shelf.addText("hello", { name: "hello.txt" });
          await AdanotchKit.shelf.addLink("https://example.com", { title: "Example" });
        }
        if (action === "notes") {
          await AdanotchKit.notes.append("line");
          await AdanotchKit.notes.create("Title", "Body");
        }
        if (action === "cal") {
          await AdanotchKit.calendar.createEvent({ title: "Sync", start: 1700000000000, durationMinutes: 30 });
        }
      }
    });
  `;
  const ext = await loadExtension({ manifest: baseManifest, script });
  await ext.action("shelf");
  await ext.action("notes");
  await ext.action("cal");
  assert.equal(ext.shelved.length, 2);
  assert.equal(ext.shelved[0]?.name, "hello.txt");
  assert.equal(ext.notes.length, 2);
  assert.equal(ext.notes[1]?.title, "Title");
  assert.equal(ext.calendarEvents[0]?.title, "Sync");
  assert.equal(ext.calendarEvents[0]?.durationMinutes, 30);

  const denied = await loadExtension({ manifest: baseManifest, permissions: [], script });
  await assert.rejects(() => denied.action("shelf"), /PermissionError/);
  await assert.rejects(() => denied.action("notes"), /PermissionError/);
  await assert.rejects(() => denied.action("cal"), /PermissionError/);
});

test("files.drop delivers dropped files and oauth manages callback URL, authorize, and tokens", async () => {
  const script = `
    AdanotchKit.activity({
      setup() {
        AdanotchKit.events.on("files.drop", async ({ files }) => {
          await AdanotchKit.shelf.addDropped(files[0].path);
        });
        AdanotchKit.events.on("oauth.callback", async ({ code, state }) => {
          if (code) await AdanotchKit.oauth.setToken(code + ":" + state, "api");
        });
      },
      async onAction(action) {
        if (action === "auth") {
          const cb = await AdanotchKit.oauth.callbackURL();
          await AdanotchKit.oauth.authorize("https://example.com/oauth?redirect_uri=" + encodeURIComponent(cb), { state: "xyz" });
        }
        if (action === "clear") {
          await AdanotchKit.oauth.clearToken("api");
        }
        if (action === "palette") {
          AdanotchKit.palette.set([{ id: "one", title: "Run one", action: "auth", keywords: ["login"], closesIsland: false }]);
        }
        if (action === "paletteClear") {
          AdanotchKit.palette.clear();
        }
      },
      async update() {
        const token = await AdanotchKit.oauth.getToken("api");
        return { expanded: AdanotchKit.ui.text(token ?? "none") };
      }
    });
  `;
  const ext = await loadExtension({ manifest: baseManifest, script });
  assert.deepEqual(ext.texts(), ["none"]);
  await ext.dropFiles([{ name: "a.txt", path: "/tmp/a.txt", ext: "txt", size: 5 }]);
  assert.equal(ext.shelved[0]?.kind, "dropped");
  assert.equal(ext.shelved[0]?.value, "/tmp/a.txt");

  await ext.action("auth");
  assert.equal(ext.oauthAuthorizeURLs.length, 1);
  await ext.oauthCallback({ code: "tok123", state: "xyz" });
  assert.equal(ext.oauthTokens.get("api"), "tok123:xyz");
  await ext.update();
  assert.deepEqual(ext.texts(), ["tok123:xyz"]);

  await ext.action("palette");
  assert.equal(ext.palette.length, 1);
  assert.equal(ext.palette[0]?.id, "one");
  assert.equal(ext.palette[0]?.closesIsland, false);
  await ext.action("paletteClear");
  assert.equal(ext.palette.length, 0);

  await ext.action("clear");
  assert.equal(ext.oauthTokens.size, 0);
});
