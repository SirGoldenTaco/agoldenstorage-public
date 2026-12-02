/* Claude for this app, with your own Claude API key (console.anthropic.com). The key stays on this device and is
 * sent only to api.anthropic.com.
 *   AGC.mount(box)          draws the key field into box (a Settings card)
 *   AGC.ready()             is there a key?
 *   AGC.ask(app, request)   one Messages API request -> the answer (JSON); throws with a readable message
 *   AGC.text(answer) / AGC.tool(answer)   the answer's text / its tool input */
"use strict";
const AGC = (() => {
  const KEY = "agc.key";
  let key = "", box = null;
  // the key is kept encrypted by the app (window.agVault: Windows DPAPI / Linux keyring), never in the page's storage in
  // plain text; a key an older version saved there is moved over (and removed from there) the first time
  const V = (typeof window !== "undefined" && window.agVault) || null;
  try { key = (V && V.get(KEY)) || ""; if (!key) { const old = localStorage.getItem(KEY) || ""; if (old) { key = old; if (V && V.set(KEY, old)) localStorage.removeItem(KEY); } } } catch (e) {}
  function draw() {
    if (!box) return;
    box.textContent = "";
    const p = document.createElement("div"); p.className = "kv small muted";
    p.textContent = "To use Claude here, paste an API key from your own Claude Console account (console.anthropic.com). It stays on this device and is only sent to Anthropic; each answer costs a few cents on your account.";
    const row = document.createElement("div"); row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";
    const k = document.createElement("input"); k.type = "password"; k.placeholder = "Claude API key (sk-ant-…)"; k.autocomplete = "off"; k.value = key; k.style.cssText = "flex:1 1 200px;min-width:0;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#2c3038);background:var(--card2,#252931);color:inherit;font:inherit";
    const msg = document.createElement("div"); msg.className = "kv"; msg.style.marginTop = "6px"; msg.textContent = key ? "Key saved." : "";
    k.onchange = () => { key = k.value.trim(); try { if (V && V.set(KEY, key)) localStorage.removeItem(KEY); else localStorage.setItem(KEY, key); } catch (e) {} msg.textContent = key ? "Key saved." : "Key removed."; try { window.dispatchEvent(new Event("agclaude-change")); } catch (e) {} };
    row.append(k); box.append(p, row, msg);
  }
  async function ask(app, request) {
    if (!key) throw new Error("Add your Claude API key first (Settings → Claude).");
    let r; try {
      r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", body: JSON.stringify(request),
        headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" } });
    } catch (e) { throw new Error("Couldn't reach Claude. Check the internet connection."); }
    const j = await r.json().catch(() => null);
    if (r.status === 401) throw new Error("That Claude API key isn't accepted. Check it in Settings → Claude.");
    if (r.status === 429 || r.status === 529) throw new Error("Claude is busy right now. Try again in a minute.");
    if (!r.ok) throw new Error((j && j.error && (j.error.message || j.error)) || "Claude couldn't answer (" + r.status + ").");
    return j;
  }
  const text = (j) => ((j && j.content) || []).filter((c) => c.type === "text").map((c) => c.text).join("").trim();
  const tool = (j) => { const t = ((j && j.content) || []).find((c) => c.type === "tool_use"); if (!t) throw new Error("Claude's answer couldn't be read."); return t.input || {}; };
  /** Light Markdown (bold, bullets, headings) to safe HTML, for showing Claude's text. */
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
  return { mount(b) { box = b; draw(); }, ready: () => !!key, ask, text, tool, md };
})();
