/**
 * Self-contained interactive architecture explorer rendered inside an <iframe srcDoc>.
 * Clicking a layer reveals its description — works fully offline.
 */
export const ARCH_EXPLORER = `<!doctype html>
<html><head><meta charset="utf-8"/>
<style>
  :root{ --bg:#0b1020; --soft:#16203a; --line:rgba(174,184,212,.18);
         --ink:#eef2fb; --dim:#aeb8d4; --accent:#f0b429; --a2:#5ec8d8; --a3:#b18cf0; }
  *{box-sizing:border-box}
  body{margin:0;font-family:Inter,system-ui,sans-serif;background:var(--bg);color:var(--ink);
       height:100vh;display:grid;grid-template-columns:1.1fr .9fr;gap:18px;padding:22px;}
  .stack{display:flex;flex-direction:column;gap:10px;justify-content:center}
  .layer{border:1px solid var(--line);border-radius:12px;padding:16px 18px;cursor:pointer;
          background:var(--soft);transition:all .15s ease;display:flex;align-items:center;gap:14px}
  .layer:hover{transform:translateX(4px)}
  .layer.active{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
  .layer .ic{font-size:24px}
  .layer .t{font-weight:600;font-size:17px}
  .layer .s{font-size:13px;color:var(--dim)}
  .panel{border:1px solid var(--line);border-radius:14px;padding:26px;background:var(--soft);
          display:flex;flex-direction:column;justify-content:center}
  .panel h2{margin:0 0 10px;font-size:24px;color:#fff}
  .panel .tag{font-family:ui-monospace,monospace;font-size:12px;color:var(--accent);
              letter-spacing:.06em;text-transform:uppercase;margin-bottom:8px}
  .panel p{margin:0 0 14px;line-height:1.5;color:var(--dim);font-size:16px}
  .panel ul{margin:0;padding-left:18px;color:var(--ink);line-height:1.6;font-size:15px}
  .hint{font-size:13px;color:var(--dim);opacity:.7;margin-top:8px}
</style></head>
<body>
  <div class="stack" id="stack"></div>
  <div class="panel" id="panel"></div>
<script>
  const layers = [
    { ic:"🧭", t:"Coaching Layer", s:"goals, scaffolding, Socratic prompts",
      tag:"why it's a coach, not a tool",
      desc:"Turns a capable model into a coach: it keeps the researcher's goal in view, asks before assuming, and pushes back.",
      pts:["Holds the long-horizon objective","Surfaces assumptions & confounds","Teaches, doesn't just answer"] },
    { ic:"🧠", t:"Reasoning Core", s:"the language model",
      tag:"the brain",
      desc:"A frontier LLM does planning, decomposition, and synthesis. Everything else exists to feed it good context and act on its decisions.",
      pts:["Plans multi-step work","Decides which tool to call","Synthesizes findings"] },
    { ic:"🔧", t:"Tools & Actuators", s:"code, search, data, plots",
      tag:"the hands",
      desc:"Typed functions the agent can call: run code, query data, search literature, render figures. This is where intent becomes action.",
      pts:["Execute & inspect code","Query datasets and APIs","Read/write the workspace"] },
    { ic:"📚", t:"Knowledge & Retrieval", s:"papers, notes, prior runs",
      tag:"long-term memory",
      desc:"Grounding in the lab's corpus and the literature, retrieved on demand so claims stay tethered to sources.",
      pts:["Vector + keyword retrieval","Cited, checkable claims","Lab-specific context"] },
    { ic:"💾", t:"Working Memory", s:"state across the session",
      tag:"the hippocampus",
      desc:"Tracks what's been tried, what failed, and what the researcher cares about — so the agent doesn't loop or forget.",
      pts:["Scratchpad of progress","Failure history","Researcher preferences"] },
  ];
  const stack = document.getElementById("stack");
  const panel = document.getElementById("panel");
  function select(i){
    [...stack.children].forEach((c,j)=>c.classList.toggle("active", i===j));
    const L = layers[i];
    panel.innerHTML =
      '<div class="tag">'+L.tag+'</div>'+
      '<h2>'+L.ic+'  '+L.t+'</h2>'+
      '<p>'+L.desc+'</p>'+
      '<ul>'+L.pts.map(p=>'<li>'+p+'</li>').join('')+'</ul>'+
      '<div class="hint">Click another layer to explore →</div>';
  }
  layers.forEach((L,i)=>{
    const d=document.createElement("div");
    d.className="layer";
    d.innerHTML='<span class="ic">'+L.ic+'</span><div><div class="t">'+L.t+'</div><div class="s">'+L.s+'</div></div>';
    d.onclick=()=>select(i);
    stack.appendChild(d);
  });
  select(0);
</script>
</body></html>`;
