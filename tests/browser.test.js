import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFile } from "node:fs/promises";
const source = await readFile(new URL("../public/tracking.js", import.meta.url), "utf8");
function browser(search = "") {
  let now = 100000;
  const messages = [], listeners = new Map(), timers = [];
  const storage = () => { const data = new Map(); return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), removeItem: key => data.delete(key) }; };
  const listen = (key, fn) => { if (!listeners.has(key)) listeners.set(key, []); listeners.get(key).push(fn); };
  const context = {
    Date: class extends Date { static now() { return now; } }, Math, URLSearchParams, URL, Blob,
    crypto: { randomUUID: () => `id-${Math.random()}` }, localStorage: storage(), sessionStorage: storage(),
    navigator: { userAgent: "browser", sendBeacon: (_url, blob) => { messages.push(blob); return true; } },
    document: { readyState: "complete", referrer: "", documentElement: { lang: "en", scrollHeight: 2000 }, visibilityState: "visible", hasFocus: () => true, addEventListener: listen },
    window: { location: { pathname: "/writing/paper-clover/chapter-1.html", search, href: `https://emilisimon.com/writing/paper-clover/chapter-1.html${search}`, origin: "https://emilisimon.com" }, innerHeight: 500, scrollY: 0, addEventListener: listen },
    setInterval: fn => timers.push(fn),
  };
  vm.createContext(context); vm.runInContext(source, context);
  return { context, messages, tick: () => { now += 15000; timers.forEach(fn => fn()); }, emit: (name, event = {}) => listeners.get(name)?.forEach(fn => fn(event)) };
}
test("chapters record opens, foreground time and deduplicated scroll milestones", async () => {
  const b = browser(); b.tick(); b.context.window.scrollY = 1500; b.emit("scroll"); b.emit("scroll");
  b.context.document.documentElement.lang = "hu";
  b.emit("emili:analytics", { detail: { label: "contact_form_success" } });
  const events = await Promise.all(b.messages.map(async blob => JSON.parse(await blob.text())));
  assert.equal(events.filter(e => e.type === "pageview").length, 1);
  assert.equal(events[0].path, "/writing/paper-clover/chapter-1.html");
  assert.equal(events.find(e => e.type === "heartbeat").activeMs, 15000);
  assert.equal(events.filter(e => e.type === "section_view").length, 4);
  assert.equal(events.find(e => e.label === "contact_form_success").lang, "hu");
});
test("owner exclusion records no events", () => {
  const b = browser("?es_owner=1");
  assert.equal(b.messages.length, 0); assert.equal(b.context.localStorage.getItem("es_owner"), "1");
});
