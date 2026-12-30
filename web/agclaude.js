/* AI for this aGolden app (Settings → AI/Internet). Same file in every aGolden app with ✨ features (kept once in the kit).
 * Who answers is ticked in a list that starts with Off (owner 12-08). Several can be ticked at once (owner 12-09, "Ask"):
 * then every ✨ ask first shows a small chooser with the ticked ones, and the person picks who answers this time.
 *   Off            no AI at all: every ✨ button is out of sight and nothing is ever sent
 *   Claude         your own Claude key (api.anthropic.com)
 *   OpenRouter     your own OpenRouter key (openrouter.ai), free models or paid ones
 *   Other service  any OpenAI-compatible address and key (LM Studio, Groq, your own…)
 *   On this PC     Ollama (127.0.0.1:11434): nothing leaves this PC (not listed on phones and tablets: none runs there)
 * Keys are kept encrypted by the app (window.agVault); without it (a browser preview) they live for this run only.
 *   AGC.mount(box)          draws the choice, its key / model / test and "where it goes" into box (a Settings card)
 *   AGC.mount(box, { ai: false })   an app without ✨ of its own: only the Internet switch and what it stops
 *   AGC.ready()             a provider is chosen and set up
 *   AGC.on()                not Off
 *   AGC.can("web")          the chosen provider can search the web (Claude)
 *   AGC.ask(app, request)   one Messages API request (Claude's format) -> the answer in Claude's format; the request is
 *                           turned into the other services' format and back, so the app doesn't care who answers
 *   AGC.text(answer) / AGC.tool(answer) / AGC.md(text)
 *   AGC.name()              who answers, in words ("Claude", "OpenRouter · Llama 4 Maverick", …)
 *   AGC.pick(app) / AGC.askAs(who, app, request)   for a talk of several asks (a ✨ workflow): who answers is picked
 *                           once (the chooser only when several are ticked), then every ask in that talk goes to them
 *   AGC.net()               the app's internet features are on (Settings → AI/Internet → Internet)
 *   AGC.netUses(list)       the app says what it does online, one line each: shown in the pop-up before Internet goes off
 *   AGC.netStill(line)      optional: the app's own "Still works: …" line for that pop-up, for an app whose Check for
 *                           updates goes through what Internet off stops (aGoldenHub): the pop-up and the switch then
 *                           don't promise that Check for updates keeps working
 *   AGC.aiUses(list)        the same for its ✨ features: shown in the pop-up before AI is set to Off
 * Internet off (owner 12-08): every element marked data-agnet is out of sight (html.ag-net-off), and only On this PC (Ollama)
 * can still answer ✨. Turning it off first shows a pop-up with everything that stops in this app.
 * The page hides everything marked data-agai while AI is Off (html.ag-ai-off). Changes fire "agclaude-change". */
"use strict";
const AGC = (() => {
  const PUBLIC = true;                      // public copies: true (the public maker sets it); Off is then the start
  const PKEY = "agc.ai";

  const V = (typeof window !== "undefined" && window.agVault) || null;
  const mem = {};
  const vget = (k) => { try { return V ? V.get(k) || "" : mem[k] || ""; } catch (e) { return mem[k] || ""; } };
  const vset = (k, v) => { try { if (V) V.set(k, v || ""); else mem[k] = v || ""; } catch (e) { mem[k] = v || ""; } };
  const PROV = [
    ["off", "Off", PUBLIC ? "No AI: every ✨ button is gone and nothing is ever sent (where the app starts)." : "No AI: every ✨ button is gone and nothing is ever sent.", "nowhere"],
    ["claude", "Claude", "Your Claude key. Best results; paid per use (a few cents).", "api.anthropic.com"],
    ["openrouter", "OpenRouter", "Your OpenRouter key. Free models or paid ones.", "openrouter.ai/api/v1"],
    ["other", "Other service", "Any OpenAI-compatible address and key.", "the address you type"],
    ["ollama", "On this PC (Ollama)", "Free and private: nothing leaves this PC.", "127.0.0.1:11434 (Ollama)"],
  ];
  // phones and tablets (Android, iPhone, iPad) have no Ollama on 127.0.0.1: the choice is left out there (owner 12-16);
  // one ticked earlier drops out with the check below
  const HAS_OLLAMA = !(typeof navigator !== "undefined" && /Android|iPhone|iPad/i.test(navigator.userAgent || ""));
  if (!HAS_OLLAMA) PROV.splice(PROV.findIndex((x) => x[0] === "ollama"), 1);

  let P = { p: "off", on: null, net: !PUBLIC, model: {}, base: "", test: "" };

  try { const s = JSON.parse(localStorage.getItem(PKEY) || "null"); if (s && s.p) P = Object.assign(P, s); } catch (e) {}

  if (!PROV.some((x) => x[0] === P.p)) P.p = "off";
  // P.p = the one shown for setting up; P.on = the ticked ones (older copies kept only P.p)
  if (!Array.isArray(P.on)) P.on = P.p !== "off" ? [P.p] : [];
  P.on = P.on.filter((id, i, a) => id !== "off" && PROV.some((x) => x[0] === id) && a.indexOf(id) === i);
  const saveP = () => { try { localStorage.setItem(PKEY, JSON.stringify(P)); } catch (e) {} };
  const STAYS = () => PROV.filter((x) => x[0] !== "off" && LOCAL(x[0])).map((x) => x[1]).join(" and ");      // who still answers with Internet off
  const LOCAL = (p) => p === "off" || p === "ollama" ;
  let USES = [], AIUSES = [], STILL = "", NOAI = false;
  const reach = (p) => P.net || LOCAL(p);
  const aiOff = () => !P.on.some(reach);
  const fire = () => { vset("agnet.off", P.net ? "" : "1");      // the app's own Windows side reads it too (its logs stop)
    try { document.documentElement.classList.toggle("ag-ai-off", aiOff()); document.documentElement.classList.toggle("ag-net-off", !P.net); window.dispatchEvent(new Event("agclaude-change")); } catch (e) {} };
  let box = null;

  /* ---- small page helpers */
  function el(t, c, txt) { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  function kv(t) { return el("div", "kv agai-kv", t); }
  function button(t, c, fn) { const b = el("button", c || "", t); b.type = "button"; b.onclick = fn; return b; }
  function input(type, ph, val) { const i = el("input"); i.type = type; i.placeholder = ph; i.value = val || ""; i.spellcheck = false; return i; }
  const keyName = (p) => "agc.key." + p;
  const BASE = { openrouter: "https://openrouter.ai/api/v1", ollama: "http://127.0.0.1:11434/v1"  };
  const baseOf = (p) => (p === "other" ? String(P.base || "").replace(/\/+$/, "") : BASE[p] || "");
  const needKey = (p) => p === "claude" || p === "openrouter";
  const modelOf = (p) => (P.model && P.model[p]) || "";
  const readyP = (p) => {
    if (!p || p === "off" || !reach(p)) return false;

    if (needKey(p) && !vget(keyName(p))) return false;
    if (p === "other" && !baseOf(p)) return false;
    if (p !== "claude" && !modelOf(p)) return false;
    return true;
  };
  const usable = () => P.on.filter(readyP);
  const ready = () => usable().length > 0;
  let LAST = "";
  const name = (q) => { const p = q || LAST || (usable()[0]) || P.p; const x = PROV.find((v) => v[0] === p); const m = modelOf(p); return (x ? x[1] : "") + (m && p !== "claude" ? " · " + m : ""); };

  /* ---- the list of models (OpenRouter: free ones marked; Other: its /models; Ollama: the ones installed) */
  let MODELS = {}, modelsMsg = "";
  async function loadModels(p) {
    modelsMsg = "Asking for the list of models…"; draw();
    try {
      let list = [];
      if (p === "ollama") { const r = await fetch("http://127.0.0.1:11434/api/tags"); const j = await r.json(); list = (j.models || []).map((m) => ({ id: m.name, n: m.name })); }
      else {

        const h = {}; const k = vget(keyName(p)); if (k) h.Authorization = "Bearer " + k;
        const r = await fetch(baseOf(p) + "/models", { headers: h }); const j = await r.json();
        list = (j.data || []).map((m) => { const free = p === "openrouter" && m.pricing && Number(m.pricing.prompt) === 0 && Number(m.pricing.completion) === 0; return { id: m.id, n: (m.name || m.id) + (free ? " · Free" : ""), free }; });
        if (p === "openrouter") list.sort((a, b) => (b.free ? 1 : 0) - (a.free ? 1 : 0) || a.n.localeCompare(b.n));
      }
      MODELS[p] = list; modelsMsg = list.length ? "" : p === "ollama" ? "No model installed in Ollama yet (ollama pull <name>)." : "No models came back.";
    } catch (e) { modelsMsg =  p === "ollama" ? "Ollama isn't answering on this PC (is it installed and running?)." : "Couldn't get the list of models. Check the address, the key and the internet connection."; }
    draw();
  }

  /* ---- Settings: the choice on the left, where it goes on the right (mock-up D, owner 12-08) */
  // whole sentences, never joined from pieces: the translations are looked up by the whole English sentence (12-21)
  const offLine = () => (NOAI ? (STILL ? "Off: nothing in this app goes online by itself." : "Off: nothing in this app goes online by itself. Check for updates has its own switches under Updates.") : HAS_OLLAMA
    ? (STILL ? "Off: nothing in this app goes online by itself; only On this PC (Ollama) can still answer ✨." : "Off: nothing in this app goes online by itself; only On this PC (Ollama) can still answer ✨. Check for updates has its own switches under Updates.")
    : (STILL ? "Off: nothing in this app goes online by itself, so no ✨ ask can be answered." : "Off: nothing in this app goes online by itself, so no ✨ ask can be answered. Check for updates has its own switches under Updates."));
  function draw() {
    if (!box) return; box.textContent = ""; box.classList.add("agai-box");
    // Internet (owner 12-08): on its own row above the AI list; off = no internet at all from this app's own features
    const nr = el("div", "agai-net"), nt = el("div", "agai-nt"); nt.append(el("b", null, "Internet"), el("small", null, P.net ? "On: the features listed under \"What turning it off stops\" can go online, only when they say so." : offLine()));
    const sw = el("label", "agai-sw"), cb = el("input"); cb.type = "checkbox"; cb.checked = P.net; cb.setAttribute("aria-label", "Internet");
    cb.onchange = async () => { if (cb.checked) { P.net = true; saveP(); draw(); fire(); return; } cb.checked = true; if (await netOffAsk()) { P.net = false; saveP(); draw(); fire(); } };
    sw.append(cb, el("i")); nr.append(nt, sw); box.appendChild(nr);
    if (NOAI) { nr.style.marginBottom = "0"; const s = el("div", "agai-side"); s.append(el("h5", null, "What turning Internet off stops")); const u0 = el("ul", "agai-uses"); for (const u of netList()) u0.appendChild(el("li", null, u)); s.appendChild(u0); box.appendChild(s); return; }
    const two = el("div", "agai-two"), left = el("div", "agai-left"), side = el("div", "agai-side");
    const rad = el("div", "agai-rad"); rad.setAttribute("role", "group"); rad.setAttribute("aria-label", "Who answers ✨");
    const turnOn = (id) => { if (!P.on.includes(id)) P.on = P.on.concat([id]); };
    for (const [id, n, d] of PROV) {
      const isOn = id === "off" ? !P.on.length : P.on.includes(id), shown = P.p === id;
      const b = el("button", "agai-opt" + (isOn ? " on" : "") + (shown && id !== "off" ? " shown" : "") + (!P.net && !LOCAL(id) ? " nonet" : "")); b.type = "button"; if (!P.net && !LOCAL(id)) b.title = "Needs the internet (turned off above)";
      b.setAttribute("role", "checkbox"); b.setAttribute("aria-checked", isOn ? "true" : "false");
      const tick = el("i", id === "off" ? "rd" : "tk"); if (id !== "off") b.title = isOn ? "Click to stop using it" : "Click to use it";
      b.append(tick, Object.assign(el("span"), { innerHTML: "" })); const t = b.lastChild; t.append(el("b", null, n), el("small", null, d));
      if (id !== "off" && shown && isOn) t.appendChild(el("em", "agai-ed", "Setting up ↓"));
      else if (id !== "off" && isOn) { const su = el("em", "agai-ed agai-su", "Set up ↓"); su.title = "Open its settings below (keeps it on)"; t.appendChild(su); }
      const load = () => { if ((id === "openrouter" || id === "ollama"  || id === "other") && !MODELS[id] && (id !== "other" || baseOf(id))) loadModels(id); };
      b.onclick = async (e) => {
        if (id === "off") { if (!P.on.length) return; if (!aiOff() && !(await offAsk("Turn AI off in this app?", aiList()))) return; P.on = []; P.p = "off"; P.test = ""; saveP(); draw(); fire(); return; }
        if (isOn && e.target.closest && e.target.closest(".agai-su")) { P.p = id; P.test = ""; saveP(); draw(); load(); return; }   // "Set up ↓": open it, keep it on
        if (isOn) {                                            // anywhere else on a ticked card: turn it off
          if (P.on.length === 1 && !aiOff() && !(await offAsk("Turn AI off in this app?", aiList()))) return;
          P.on = P.on.filter((x) => x !== id); if (P.p === id) P.p = P.on[0] || "off"; P.test = ""; saveP(); draw(); fire(); return; }
        turnOn(id); if (P.p !== id) { P.p = id; P.test = ""; } saveP(); draw(); fire(); load();
      };
      rad.appendChild(b);
    }
    if (P.on.length > 1) rad.appendChild(kv("✓ " + P.on.length + " ticked: each ✨ asks which one answers. Click one to turn it on or off; Set up ↓ opens its settings."));
    left.appendChild(rad);
    const p = P.p, f = el("div", "agai-f");

    if (p === "other") { const a = input("text", "Address (for example http://127.0.0.1:1234/v1)", P.base); a.onchange = () => { P.base = a.value.trim(); saveP(); MODELS.other = null; loadModels("other"); }; f.appendChild(a); }
    if (p === "claude" || p === "openrouter" || p === "other") {
      const row = el("div", "agai-row"), has = !!vget(keyName(p));
      const k = input("password", has ? "Key saved (type a new one to replace it)" : p === "claude" ? "Claude key (sk-ant-…)" : p === "openrouter" ? "OpenRouter key (sk-or-…)" : "Key (if the service needs one)", "");
      k.autocomplete = "off"; k.onchange = () => { vset(keyName(p), k.value.trim()); k.value = ""; if (p !== "claude") { MODELS[p] = null; loadModels(p); } else draw(); fire(); };
      row.append(k); if (has) row.append(button("Forget the key", "ghost small", () => { vset(keyName(p), ""); draw(); fire(); }));
      f.appendChild(row);
      if (!V) f.appendChild(kv("In this preview the key is only kept until the app closes."));
    }
    if (p === "openrouter" || p === "other" || p === "ollama" ) {
      const list = MODELS[p] || [], cur = modelOf(p);
      const q = input("search", "Search models", ""), sel = el("select", "agai-model");
      const fill = () => { const w = q.value.trim().toLowerCase(); sel.textContent = ""; const o0 = el("option", null, cur ? "Model: " + cur : "Pick a model"); o0.value = cur; sel.appendChild(o0);
        for (const m of list) { if (w && !m.n.toLowerCase().includes(w)) continue; const o = el("option", null, m.n); o.value = m.id; sel.appendChild(o); } };
      q.oninput = fill; sel.onchange = () => { P.model = Object.assign({}, P.model, { [p]: sel.value }); saveP(); draw(); fire(); };
      fill(); const row = el("div", "agai-row"); row.append(q, button("Refresh", "ghost small", () => loadModels(p))); f.append(row, sel);
      if (modelsMsg) f.appendChild(kv(modelsMsg));
    }
    if (p !== "off") {
      const row = el("div", "agai-row agai-testrow"), pill = el("span", "agai-pill" + (P.testOk === true ? " ok" : P.testOk === false ? " bad" : ""), P.test || "Not tested yet");
      const tb = button("", "agai-test", async () => {
        tb.disabled = true; pill.className = "agai-pill busy"; pill.textContent = "Testing…"; const t0 = Date.now();
        try { await ask("test", { model: "claude-haiku-5-5", max_tokens: 20, messages: [{ role: "user", content: "Answer with the single word: ready" }] }); const s = ((Date.now() - t0) / 1000).toFixed(1) + " s";
          P.test = "✓ " + name(P.p) + " answered in " + s; P.testOk = true; }
        catch (e) { P.test = "✕ " + e.message; P.testOk = false; }
        saveP(); pill.className = "agai-pill " + (P.testOk ? "ok" : "bad"); pill.textContent = P.test; tb.disabled = false;
      });
      tb.append(el("span", "agai-ti", "⚡"), el("span", null, "Test the connection"));
      row.append(tb, pill); f.append(row);
    }
    if (f.childNodes.length) left.appendChild(f);
    // where it goes, what is sent, the warning about free models
    side.appendChild(el("h5", null, "Where it goes"));
    const tb = el("div", "agai-addr"); for (const [id, n, , a] of PROV) { if (id === "off") continue; const r = el("div", P.on.includes(id) ? "on" : ""); r.append(el("span", null, n), el(id === "other" ? "em" : "code", null, a)); tb.appendChild(r); } side.appendChild(tb);
    side.appendChild(el("h5", null, "What turning Internet off stops"));
    const ul = el("ul", "agai-uses"); for (const u of netList()) ul.appendChild(el("li", null, u)); side.appendChild(ul);
    if (AIUSES.length) { side.appendChild(el("h5", null, "What AI does in this app")); const ua = el("ul", "agai-uses"); for (const u of AIUSES) ua.appendChild(el("li", null, u)); side.appendChild(ua); }
    side.appendChild(el("h5", null, "AI: what is sent"));
    side.appendChild(kv(aiOff() ? (!P.on.length ? "Nothing: AI is off." : "Nothing: this choice needs the internet, which is off.") : "Only what a ✨ button says it sends, and only when you press it (or turn on a setting that asks by itself). Never your key to anyone else."));
    if (P.on.includes("openrouter")) side.appendChild(el("div", "agai-warn", "⚠ Free models on OpenRouter are run by providers that may keep or train on what you send. In your OpenRouter account, Settings → Privacy lets you turn off providers that train on your data; with that off, fewer free models are offered."));
    two.append(left, side); box.appendChild(two);
  }

  /* ---- what turning Internet off stops in this app: the app's own lines (AGC.netUses), then AI */
  function netList() {
    if (NOAI) return USES.concat([STILL || "Still works: everything else in the app, and Check for updates"]);
    const ai = PROV.filter((x) => !LOCAL(x[0])).map((x) => x[1]).join(", ");
    return USES.concat(["✨ AI through " + ai + (HAS_OLLAMA ? " (" + STAYS() + (STAYS().includes(" and ") ? " still work)" : " still works)") : ""), STILL || "Still works: everything else in the app, and Check for updates"]);
  }
  function aiList() { return AIUSES.concat(["Nothing is sent to any AI; the internet features without AI keep working", "Still works: everything else in the app"]); }
  const netOffAsk = () => offAsk("Turn the internet off in this app?", netList());
  function offAsk(title, list) {
    return new Promise((res) => {
      const o = el("div", "agai-pop"); o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true");
      const c = el("div", "agai-popc"); c.append(el("h3", null, title), el("p", null, "This is what stops, until you turn it back on here:"));
      const ul = el("ul", "agai-uses"); for (const u of list) ul.appendChild(el("li", null, u)); c.appendChild(ul);
      const r = el("div", "agai-row"); r.style.justifyContent = "flex-end";
      const done = (v) => { o.remove(); document.removeEventListener("keydown", k); res(v); };
      const k = (e) => { if (e.key === "Escape") done(false); };
      r.append(button("Keep it on", "ghost", () => done(false)), button("Turn it off", "dng", () => done(true))); c.appendChild(r);
      o.appendChild(c); o.onclick = (e) => { if (e.target === o) done(false); }; document.addEventListener("keydown", k); document.body.appendChild(o);
      setTimeout(() => { try { r.firstChild.focus(); } catch (e) {} }, 0);
    });
  }

  /* ---- asking: Claude's request format in, Claude's answer format out */
  /* several ticked (owner 12-09 "Ask"): a small chooser before each ✨ ask; "until the app closes" keeps the pick for that feature */
  const KEEP = {};
  function choose(app, list) {
    if (KEEP[app] && list.includes(KEEP[app])) return Promise.resolve(KEEP[app]);
    return new Promise((res) => {
      const o = el("div", "agai-pop"); o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Which AI answers?");
      const c = el("div", "agai-popc agai-ch"); c.append(el("h3", null, "✨ Which AI answers?"), el("p", null, "You have " + list.length + " ticked in Settings → AI/Internet. Pick one for this time:"));
      const g = el("div", "agai-chl"), keep = el("label", "agai-keep"), kb = el("input"); kb.type = "checkbox"; keep.append(kb, el("span", null, "Use it for this feature until the app closes"));
      const done = (v) => { o.remove(); document.removeEventListener("keydown", k); if (v && kb.checked) KEEP[app] = v; res(v); };
      const k = (e) => { if (e.key === "Escape") done(""); };
      for (const id of list) {
        const x = PROV.find((v) => v[0] === id) || [id, id, "", ""], b = el("button", "agai-cho"); b.type = "button";
        const t = el("span"); t.append(el("b", null, name(id)), el("small", null, LOCAL(id) ? "Stays on this PC." : "Goes to " + (x[3] || "the service") + "."));
        b.append(el("i", "agai-cdot" + (LOCAL(id) ? " loc" : "")), t); b.onclick = () => done(id); g.appendChild(b);
      }
      const r = el("div", "agai-row"); r.style.justifyContent = "space-between"; r.append(keep, button("Cancel", "ghost", () => done("")));
      c.append(g, r); o.appendChild(c); o.onclick = (e) => { if (e.target === o) done(""); }; document.addEventListener("keydown", k); document.body.appendChild(o);
      setTimeout(() => { try { g.firstChild.focus(); } catch (e) {} }, 0);
    });
  }
  async function ask(app, request) {
    if (app === "test") return askWith(P.p, app, request);
    if (!P.on.length) throw new Error("AI is off (Settings → AI/Internet).");
    const list = usable();
    if (!list.length) return askWith(P.on.find(reach) || P.on[0], app, request);   // says what is missing
    let p = list[0];
    if (list.length > 1) { p = await choose(app, list); if (!p) { const e = new Error("Cancelled: no AI was picked."); e.name = "AbortError"; e.cancelled = true; throw e; } }
    return askWith(p, app, request);
  }
  async function askWith(p, app, request) {
    LAST = p;
    if (p === "off") throw new Error("AI is off (Settings → AI/Internet).");
    if (!P.net && !LOCAL(p)) throw new Error("Internet is off in this app (Settings → AI/Internet), so " + name(p) + " can't be reached." + (HAS_OLLAMA ? " " + STAYS() + (STAYS().includes(" and ") ? " still work." : " still works.") : ""));

    if (!readyP(p)) throw new Error("Finish setting up " + name(p) + " first (Settings → AI/Internet): " + (needKey(p) && !vget(keyName(p)) ? "the key" : p === "other" && !baseOf(p) ? "the address" : "the model") + " is missing.");
    if (p === "claude") {
      const req = Object.assign({}, request); let r;
      try { r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "content-type": "application/json", "x-api-key": vget(keyName("claude")), "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" }, body: JSON.stringify(req) }); }
      catch (e) { throw new Error("Couldn't reach Claude. Check the internet connection."); }
      const j = await r.json().catch(() => null);
      if (!r.ok) throw new Error(r.status === 401 ? "Claude refused the key (Settings → AI/Internet)." : (j && j.error && (j.error.message || j.error)) || "Claude couldn't answer (" + r.status + ").");
      return j;
    }
    return askOpenAI(p, request);
  }
  const blocks = (c) => (typeof c === "string" ? [{ type: "text", text: c }] : c || []);
  function toOpenAI(request, model) {
    const msgs = [];
    const sys = blocks(request.system).filter((b) => b.type === "text").map((b) => b.text).join("\n\n");
    if (sys) msgs.push({ role: "system", content: sys });
    for (const m of request.messages || []) {
      const parts = []; let toolText = "";
      for (const b of blocks(m.content)) {
        if (b.type === "text") parts.push({ type: "text", text: b.text });
        else if (b.type === "image" && b.source && b.source.type === "base64") parts.push({ type: "image_url", image_url: { url: "data:" + b.source.media_type + ";base64," + b.source.data } });
        else if (b.type === "tool_result") toolText += (typeof b.content === "string" ? b.content : blocks(b.content).map((x) => x.text || "").join("")) + "\n";
        else if (b.type === "tool_use") parts.push({ type: "text", text: JSON.stringify(b.input || {}) });
      }
      if (toolText) parts.push({ type: "text", text: toolText });
      msgs.push({ role: m.role, content: parts.length === 1 && parts[0].type === "text" ? parts[0].text : parts });
    }
    const out = { model, messages: msgs, max_tokens: (request.max_tokens || 1024) + 4096 };      // room to think first: a thinking model's thoughts count too, and a short limit left nothing for the answer (owner 12-29)
    if (request.temperature != null) out.temperature = request.temperature;
    const tools = (request.tools || []).filter((t) => t.input_schema);          // a server tool (web search) is Claude's only
    if (tools.length) {
      out.tools = tools.map((t) => ({ type: "function", function: { name: t.name, description: t.description || "", parameters: t.input_schema } }));
      const tc = request.tool_choice; if (tc && tc.type === "tool") out.tool_choice = { type: "function", function: { name: tc.name } }; else if (tc && tc.type === "any") out.tool_choice = "required";
    }
    return out;
  }
  function jsonIn(s) { const t = String(s || ""); const a = t.indexOf("{"), b = t.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; } }

  async function askOpenAI(p, request) {

    const model = modelOf(p), body = toOpenAI(request, model), h = { "Content-Type": "application/json" }, k = vget(keyName(p));
    if (k) h.Authorization = "Bearer " + k;
    if (p === "openrouter") { h["HTTP-Referer"] = "https://github.com/SirGoldenTaco"; h["X-Title"] = "aGolden app"; }
    const call = async (b) => {
      let r; try { r = await fetch(baseOf(p) + "/chat/completions", { method: "POST", headers: h, body: JSON.stringify(b) }); }
      catch (e) { throw new Error( p === "ollama" ? "Ollama isn't answering on this PC (is it running?)." : "Couldn't reach " + name(p) + ". Check the internet connection."); }
      const j = await r.json().catch(() => null);
      if (!r.ok) { const m = (j && j.error && (j.error.message || j.error)) || "(" + r.status + ")"; const e = new Error(name(p) + " couldn't answer: " + m); e.status = r.status; throw e; }
      return j;
    };
    let j, viaText = false;
    try { j = await call(body); }
    catch (e) {

      {
      if (!body.tools || !(e.status >= 400 && e.status < 500)) throw e;
      // a model without tools: ask for the JSON in plain text instead
      const t = body.tools[0].function; viaText = t.name;
      const b2 = Object.assign({}, body); delete b2.tools; delete b2.tool_choice;
      b2.messages = body.messages.concat([{ role: "user", content: "Answer only with one JSON object for \"" + t.name + "\" that matches this JSON schema, nothing else:\n" + JSON.stringify(t.parameters) }]);
      j = await call(b2);
      }
    }
    const m = (j && j.choices && j.choices[0] && j.choices[0].message) || {}, content = [];
    const said = String(m.content || "").replace(/<think>[\s\S]*?(<\/think>|$)/g, "").trim();
    if (said) content.push({ type: "text", text: said });
    else if (!(m.tool_calls || []).length) throw new Error(name(p) + (j && j.choices && j.choices[0] && j.choices[0].finish_reason === "length" ? " was still thinking when its room ran out. Try again, or pick a model that thinks less (Settings → AI/Internet)." : " sent an empty answer. Try again, or pick another model (Settings → AI/Internet)."));
    for (const tc of m.tool_calls || []) { let inp = {}; try { inp = JSON.parse(tc.function.arguments || "{}"); } catch (e) { inp = jsonIn(tc.function.arguments) || {}; } content.push({ type: "tool_use", id: tc.id || "t", name: tc.function.name, input: inp }); }
    const wanted = (request.tools || []).find((t) => t.input_schema);
    if (wanted && !content.some((c) => c.type === "tool_use")) { const inp = jsonIn(m.content); if (inp) content.push({ type: "tool_use", id: "t", name: viaText || wanted.name, input: inp }); }
    return { content, model: j.model || model, stop_reason: "end_turn", usage: j.usage || {} };
  }
  const text = (j) => ((j && j.content) || []).filter((c) => c.type === "text").map((c) => c.text).join("").trim();
  const tool = (j) => { const t = ((j && j.content) || []).find((c) => c.type === "tool_use"); if (!t) throw new Error("The answer couldn't be read (" + name() + "). Try again, or pick another model in Settings → AI/Internet."); return t.input || {}; };
  /** Light Markdown (bold, bullets, headings) to safe HTML, for showing the answer's text. */
  function md(s) {
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
    let out = "", list = false;
    for (const line of String(s).split("\n")) {
      const t = esc(line).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
      if (/^\s*[-*•] /.test(line)) { if (!list) { out += "<ul>"; list = true; } out += "<li>" + t.replace(/^\s*[-*•] /, "") + "</li>"; continue; }
      if (list) { out += "</ul>"; list = false; }
      if (/^#{1,4} /.test(line)) out += "<h4>" + t.replace(/^#+ /, "") + "</h4>"; else if (line.trim()) out += "<p>" + t + "</p>";
    }
    return out + (list ? "</ul>" : "");
  }
  // the look of the box (the apps' own colours)
  try {
    const st = document.createElement("style"); st.id = "agai-css";
    st.textContent = "html.ag-ai-off [data-agai]{display:none!important}html.ag-net-off [data-agnet]{display:none!important}" +
      ".agai-net{display:flex;gap:14px;align-items:center;justify-content:space-between;padding:4px 0 12px;margin-bottom:10px;border-bottom:1px solid var(--line,#2a2f37)}.agai-nt{display:flex;flex-direction:column;min-width:0}.agai-nt small{color:var(--dim,#8b93a1);font-size:12.5px;margin-top:2px}" +
      ".agai-sw{position:relative;flex:none;width:46px;height:26px;cursor:pointer}.agai-sw input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}.agai-sw i{position:absolute;inset:0;border-radius:999px;background:#2c3038;transition:background .15s}.agai-sw i::after{content:'';position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#9aa1ad;transition:transform .15s}.agai-sw input:checked+i{background:rgba(227,179,65,.35)}.agai-sw input:checked+i::after{transform:translateX(20px);background:var(--gold,#e3b341)}.agai-sw input:focus-visible+i{outline:2px solid var(--gold,#e3b341);outline-offset:2px}" +
      ".agai-opt.nonet{opacity:.45}.agai-uses{margin:4px 0 0;padding-left:18px;font-size:12.5px;color:var(--dim,#8b93a1)}.agai-uses li{margin:2px 0}" +
      ".agai-pop{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}.agai-popc{background:var(--card,#16181c);border:1px solid var(--gold,#e3b341);border-radius:14px;padding:18px 20px;max-width:560px;width:100%;max-height:85vh;overflow:auto;color:var(--text,#ececee)}.agai-popc h3{margin:0 0 8px;font-size:18px}.agai-popc p{margin:0 0 6px;color:var(--dim,#8b93a1)}.agai-popc .agai-uses{font-size:14px;color:var(--text,#ececee);margin:8px 0 14px}" +
      ".agai-two{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18px;align-items:start}@media (max-width:760px){.agai-two{grid-template-columns:minmax(0,1fr)}}" +
      // narrow card (big text, a narrow window): the list and "Where it goes" one above the other, not two squeezed columns
      ".agai-box{container-type:inline-size}@container (max-width:620px){.agai-two{grid-template-columns:minmax(0,1fr)}}" +
      ".agai-left{display:flex;flex-direction:column;gap:10px;min-width:0}.agai-rad{display:flex;flex-direction:column;gap:4px}" +
      ".agai-opt{display:flex;gap:12px;align-items:flex-start;text-align:left;background:none;border:1px solid transparent;border-radius:10px;padding:10px 12px;color:inherit;font:inherit;cursor:pointer;width:100%}" +
      ".agai-opt:hover{border-color:var(--line,#2a2f37)}.agai-opt.on{border-color:var(--gold,#e3b341);background:color-mix(in srgb,var(--gold,#e3b341) 8%,transparent)}" +
      ".agai-opt i{flex:none;width:16px;height:16px;border-radius:50%;border:2px solid var(--dim,#8b93a1);margin-top:2px;box-sizing:border-box}.agai-opt.on i{border-color:var(--gold,#e3b341);background:radial-gradient(var(--gold,#e3b341) 40%,transparent 46%)}" +
      ".agai-opt i.tk{border-radius:5px;width:18px;height:18px;margin-top:1px;cursor:pointer;position:relative}.agai-opt.on i.tk{background:var(--gold,#e3b341)}.agai-opt.on i.tk::after{content:'';position:absolute;left:4px;top:0;width:5px;height:10px;border:solid #111;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}" +
      ".agai-opt.on.shown{box-shadow:inset 3px 0 0 var(--gold,#e3b341)}.agai-ed{font-style:normal;font-size:11.5px;color:var(--gold,#e3b341);margin-top:3px}.agai-su{display:inline-block;text-decoration:underline;cursor:pointer}" +
      ".agai-chl{display:flex;flex-direction:column;gap:8px;margin:12px 0 14px}.agai-cho{display:flex;gap:12px;align-items:center;text-align:left;background:color-mix(in srgb,var(--gold,#e3b341) 5%,transparent);border:1px solid var(--line,#2a2f37);border-radius:12px;padding:12px 14px;color:inherit;font:inherit;cursor:pointer;width:100%}.agai-cho:hover,.agai-cho:focus-visible{border-color:var(--gold,#e3b341);outline:none}.agai-cho span{display:flex;flex-direction:column;min-width:0}.agai-cho small{color:var(--dim,#8b93a1);font-size:12.5px}" +
      ".agai-cdot{flex:none;width:12px;height:12px;border-radius:50%;background:var(--gold,#e3b341);box-shadow:0 0 0 4px color-mix(in srgb,var(--gold,#e3b341) 20%,transparent)}.agai-cdot.loc{background:#56d364;box-shadow:0 0 0 4px rgba(86,211,100,.2)}.agai-keep{display:flex;gap:8px;align-items:center;font-size:13px;color:var(--dim,#8b93a1);cursor:pointer}.agai-keep input{flex:none!important;width:auto!important;margin:0}.agai-keep span{flex:1}" +
      ".agai-two>*{min-width:0}.agai-opt,.agai-opt *{white-space:normal!important;overflow-wrap:anywhere;text-overflow:clip!important}.agai-opt{height:auto!important;min-height:0!important;min-width:0!important;max-width:100%;box-sizing:border-box;justify-content:flex-start!important;line-height:1.3!important;text-transform:none!important;letter-spacing:0!important;overflow:hidden}" +
      ".agai-side,.agai-side *{overflow-wrap:anywhere}.agai-addr div>*{min-width:0}.agai-net .agai-nt,.agai-row>*{min-width:0}.agai-test{white-space:normal!important;height:auto!important}" +
      ".agai-opt span{display:flex;flex-direction:column;min-width:0;flex:1}.agai-opt b{font-weight:700}.agai-opt small{color:var(--dim,#8b93a1);font-size:12.5px;margin-top:2px}" +
      ".agai-f{display:flex;flex-direction:column;gap:8px}.agai-f input,.agai-f select{width:100%;box-sizing:border-box}.agai-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.agai-row input{flex:1 1 180px;min-width:0;width:auto}.agai-row button{flex:none;margin:0}" +
      ".agai-kv{font-size:12.5px;color:var(--dim,#8b93a1)}" +
      ".agai-f>button{align-self:flex-start}.agai-testrow{margin-top:2px}" +
      ".agai-test{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;border:1px solid var(--gold,#e3b341);background:color-mix(in srgb,var(--gold,#e3b341) 10%,transparent);color:var(--gold,#e3b341);font:inherit;font-weight:700;cursor:pointer;transition:background .15s,transform .1s}" +
      ".agai-test:hover{background:color-mix(in srgb,var(--gold,#e3b341) 22%,transparent)}.agai-test:active{transform:scale(.97)}.agai-test:disabled{opacity:.6;cursor:default}.agai-ti{font-size:13px}" +
      ".agai-pill{font-size:12.5px;padding:5px 11px;border-radius:999px;border:1px solid var(--line,#2a2f37);color:var(--dim,#8b93a1);min-width:0;overflow-wrap:anywhere}.agai-pill.ok{color:#56d364;border-color:#2c5a36;background:rgba(86,211,100,.08)}.agai-pill.bad{color:#ff7b72;border-color:#6b2c28;background:rgba(255,123,114,.08)}.agai-pill.busy{color:var(--gold,#e3b341)}" +
      ".agai-side{border:1px solid var(--line,#2a2f37);border-radius:12px;padding:12px 14px;min-width:0}.agai-side h5{margin:10px 0 6px;color:var(--gold,#e3b341);font-size:12px;letter-spacing:.08em;text-transform:uppercase}.agai-side h5:first-child{margin-top:0}" +
      ".agai-addr div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:8px;font-size:12.5px;color:var(--dim,#8b93a1);padding:2px 0}.agai-addr div.on{color:var(--text,#ececee)}.agai-addr code{font-size:12px;overflow-wrap:anywhere}" +
      // a phone at big text (320 px at 180%, 12-19): the test button shrinks and wraps, "Where it goes" stacks
      ".agai-row .agai-test{flex:0 1 auto;max-width:100%;box-sizing:border-box}.agai-test>span{min-width:0}" +
      "@container (max-width:300px){.agai-addr div{grid-template-columns:minmax(0,1fr);gap:0;padding:3px 0}}" +
      ".agai-warn{margin-top:8px;padding:9px 11px;border:1px solid color-mix(in srgb,var(--gold,#e3b341) 60%,transparent);border-radius:10px;color:var(--gold,#e3b341);font-size:12.5px}";
    (document.head || document.documentElement).appendChild(st);
    document.documentElement.classList.toggle("ag-ai-off", aiOff()); document.documentElement.classList.toggle("ag-net-off", !P.net);
    vset("agnet.off", P.net ? "" : "1");      // at start too: the app's Windows side (Backup to WebDAV, logs) knows it from the first start
  } catch (e) {}
  return { mount(b, o) { box = b; NOAI = !!(o && o.ai === false); draw(); }, ready, on: () => !aiOff(), net: () => !!P.net, netUses(list) { USES = (list || []).slice(); draw(); }, netStill(line) { STILL = line || ""; draw(); }, aiUses(list) { AIUSES = (list || []).slice(); draw(); }, can: (w) => (w === "web" ? usable().some((p) => p === "claude" ) : false), list: () => usable().slice(), ask,
    pick: async (app) => { if (!P.on.length) throw new Error("AI is off (Settings → AI/Internet)."); const l = usable(); if (!l.length) return P.on.find(reach) || P.on[0]; if (l.length === 1) return l[0];
      const p = await choose(app, l); if (!p) { const e = new Error("Cancelled: no AI was picked."); e.name = "AbortError"; e.cancelled = true; throw e; } return p; },
    askAs: (p, app, request) => askWith(p, app, request), text, tool, md, name, provider: () => P.p };
})();
