(() => {
  const GH = "https://github.com/abbasali123/";
  // cat: agents | rag | evals | multimodal | infra
  const P = [
    { id: "coding-agent-harness", name: "Coding agent harness", cat: ["agents", "evals"], tags: ["loop", "sandbox", "permissions", "sub-agents"], d: "The loop, tools, sandbox, permissions, skills and sub-agents around a coding model, with a transcript viewer and an eval that runs identical tasks across models.", feat: { big: true, shot: "coding-agent-harness", res: ["gpt-4.1-mini 7/8", "gpt-4o 6/8", "gpt-4o-mini 5/8"], pitch: "Same eight tasks, three models, real runs. The harness is what makes the comparison fair: one loop, one sandbox, one permission model." } },
    { id: "browser-computer-use-agent", name: "Browser computer-use agent", cat: ["agents", "evals"], tags: ["Playwright", "vision", "safety layer"], d: "Operates a web UI from screenshots with numbered boxes plus a DOM element list. A safety layer decides which actions run alone and which need approval.", feat: { shot: "browser-computer-use-agent", res: ["6/6 and 5/6 on real runs", "approval gate"], pitch: "Looks, picks one action, and a policy layer decides whether it may run. Replayable runs and a safety eval." } },
    { id: "llm-eval-redteam-platform", name: "LLM eval and red-team platform", cat: ["evals"], tags: ["LLM-as-judge", "red-team", "A/B"], d: "Point it at any HTTP chat or RAG endpoint: LLM-as-judge evaluation, automated red-team attacks with mutations, a guardrail benchmark and A/B comparison.", feat: { shot: "llm-eval-redteam-platform", res: ["judge calibration", "attack mutations"], pitch: "Tells you how good, how calibrated and how safe a system is, before a customer finds out." } },
    { id: "llm-gateway-observability-hub", name: "LLM gateway and observability hub", cat: ["infra"], tags: ["OpenAI-compatible", "fallback", "keys"], d: "An OpenAI-compatible gateway in front of model providers: routing with fallback, virtual keys and request-level observability.", feat: { shot: "llm-gateway-observability-hub", res: ["drop-in for the OpenAI SDK"], pitch: "Apps keep their OpenAI SDK and point at the gateway. Routing, keys and cost visibility live in one place." } },
    { id: "multimodal-search-generation", name: "Multimodal search and generation", cat: ["multimodal"], tags: ["Qdrant", "embeddings", "forecasting"], d: "Search a library by text, image or sound, generate images through pluggable adapters, and forecast short time series. Qdrant-backed.", feat: { shot: "multimodal-search-generation", res: ["text · image · audio", "5 forecast models"], pitch: "One library, three ways in. Captions and transcripts give meaning; local features give look and sound." } },
    { id: "graphrag-knowledge-graph-qa", name: "GraphRAG knowledge graph Q&A", cat: ["rag"], tags: ["knowledge graph", "multi-hop", "LangGraph"], d: "Extracts entities and relations into a graph, detects communities and answers multi-hop questions, benchmarked against plain vector RAG.", feat: { shot: "graphrag-knowledge-graph-qa", res: ["graph vs vector benchmark"], pitch: "Where vector search loses the thread across documents, the graph walk keeps it. Benchmarked, side by side." } },
    { id: "realtime-voice-agent", name: "Realtime voice agent", cat: ["multimodal", "agents"], tags: ["WebSocket", "LangGraph.js", "barge-in"], d: "Mic audio streams to a Fastify server that detects speech, transcribes, runs a tool-calling LangGraph.js agent and streams the spoken reply back while it is still being written.", feat: { shot: "realtime-voice-agent", res: ["streaming TTS", "barge-in"], pitch: "Interrupt it mid-sentence and it stops, drops the cut-off reply and listens. Latency is the product." } },
    { id: "durable-agent-workflows", name: "Durable agent workflows", cat: ["agents", "infra"], tags: ["Temporal", "LangGraph", "human-in-the-loop"], d: "Purchase approvals run by an agent and a human as Temporal workflows that survive crashes, deploys and week-long waits.", feat: { shot: "durable-agent-workflows", res: ["survives crashes", "escalation timers"], pitch: "The agent assesses; a person approves; the workflow outlives every deploy in between." } },
    { id: "langgraph-jev-agent-gate", name: "Agent action gate", cat: ["agents", "evals"], tags: ["LangGraph", "approval queue", "prompt injection"], d: "A support agent where every side-effecting tool call passes a verification gate, with an approval queue, prompt-injection stops and a full audit log." },
    { id: "multi-agent-dev-assistant", name: "Multi-agent dev assistant", cat: ["agents"], tags: ["5 agents", "sandbox", "approvals"], d: "Five agents plan, design, code, review and test a requirement, running the tests in a sandbox. A human approves the plan and the final code." },
    { id: "multi-agent-a2a-swarm", name: "A2A agent swarm", cat: ["agents", "infra"], tags: ["A2A", "agent cards", "delegation"], d: "Independent agent services discover each other through A2A agent cards and delegate tasks, with graceful handling when a peer is down." },
    { id: "mcp-productivity-assistant", name: "MCP productivity assistant", cat: ["agents"], tags: ["MCP", "calendar", "tasks"], d: "Connects to calendar, tasks and notes through MCP servers and prepares your day: meetings, pending work and a priority list." },
    { id: "ai-research-assistant", name: "AI research assistant", cat: ["agents", "rag"], tags: ["LangGraph", "web search", "fact-check"], d: "Plans research questions, searches the web in parallel, writes a cited report, then fact-checks and revises its own draft." },
    { id: "customer-support-ai-agent", name: "Customer support agent", cat: ["agents", "rag"], tags: ["triage", "RAG", "escalation"], d: "Triage routes each message to a specialist agent that answers from the help center, checks orders, looks up invoices and escalates to a human." },
    { id: "ai-job-application-agent", name: "Job application agent", cat: ["agents"], tags: ["LangGraph", "human approval"], d: "Finds postings, scores your fit, tailors the resume and drafts cover letters. Nothing is submitted without explicit approval." },
    { id: "enterprise-rag-pdf-chatbot", name: "Enterprise PDF RAG chatbot", cat: ["rag"], tags: ["hybrid search", "rerank", "citations"], d: "Hybrid retrieval (vector and BM25), LLM reranking, a groundedness check and page-level citations. It abstains when the documents don't answer." },
    { id: "agentic-rag-self-correction", name: "Self-correcting agentic RAG", cat: ["rag", "agents"], tags: ["self-check", "retry", "abstain"], d: "A RAG agent that checks its own retrieval and answers, rewrites the query, retries, or abstains instead of guessing." },
    { id: "open-model-rag-lab", name: "Open-model RAG lab", cat: ["rag", "evals"], tags: ["recipes", "benchmark", "cost"], d: "Compare RAG recipes (chunking, retrieval, reranking, query transforms, generation) on the same labelled questions for quality, latency and cost." },
    { id: "finance-document-analyst", name: "Finance document analyst", cat: ["rag", "multimodal"], tags: ["extraction", "anomalies", "reports"], d: "Extracts and categorizes transactions from statements and invoices, flags unusual ones, answers questions and writes monthly reports." },
    { id: "multimodal-document-intelligence", name: "Multimodal document intelligence", cat: ["multimodal", "evals"], tags: ["OCR", "VLM", "PII redaction", "review queue"], d: "OCR, PII redaction, vision-language extraction, confidence scoring and routing to a human review queue, plus page-image retrieval." },
    { id: "llm-finetuning-studio", name: "LLM fine-tuning studio", cat: ["infra"], tags: ["SFT", "LoRA", "DPO", "registry"], d: "The whole loop: validate a dataset, train (SFT with LoRA/QLoRA, DPO, distillation), compare to the baseline, register, promote and publish." },
  ];
  const CATS = { all: "All", agents: "Agents", rag: "RAG", evals: "Evals & safety", multimodal: "Multimodal & voice", infra: "LLMOps & infra" };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const tags = (p) => `<div class="tags">${p.tags.map((t) => `<i>${esc(t)}</i>`).join("")}</div>`;

  // featured
  document.getElementById("featured").innerHTML = P.filter((p) => p.feat).map((p) => `
    <article class="card feat reveal ${p.feat.big ? "big" : ""}">
      <div class="shot"><img src="assets/shots/${p.feat.shot}.jpg" alt="${esc(p.name)} screenshot" loading="lazy" width="1200" height="750"></div>
      <div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.feat.pitch)}</p>
        <div class="res">${p.feat.res.map((r) => `<b>${esc(r)}</b>`).join("")}</div>${tags(p)}
        <div class="links"><a href="${GH}${p.id}" target="_blank" rel="noopener">Code &amp; README →</a></div></div>
    </article>`).join("");

  // all projects
  const grid = document.getElementById("grid");
  grid.innerHTML = P.map((p) => `
    <article class="card proj reveal" id="p-${p.id}" data-cat="${p.cat.join(" ")}">
      <h3>${esc(p.name)}</h3><p>${esc(p.d)}</p>${tags(p)}
      <div class="links"><a href="${GH}${p.id}" target="_blank" rel="noopener">View code →</a></div></article>`).join("");
  const filters = document.getElementById("filters");
  filters.innerHTML = Object.entries(CATS).map(([k, v], i) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${i === 0}">${v}</button>`).join("");
  const apply = (f) => {
    filters.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
    grid.querySelectorAll(".proj").forEach((c) => c.classList.toggle("hide", f !== "all" && !c.dataset.cat.split(" ").includes(f)));
  };
  filters.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) apply(b.dataset.f); });
  document.querySelectorAll("[data-goto]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault(); apply("all");
    const t = document.getElementById("p-" + a.dataset.goto); if (!t) return;
    t.scrollIntoView({ behavior: "smooth", block: "center" }); t.classList.remove("flash"); void t.offsetWidth; t.classList.add("flash");
  }));

  // card spotlight
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  });

  // reveal on scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  // nav + progress
  const nav = document.getElementById("nav"), bar = document.getElementById("progress");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 8);
    const h = document.documentElement; bar.style.width = (scrollY / Math.max(1, h.scrollHeight - h.clientHeight)) * 100 + "%";
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // copy email
  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("abbasashraff12313@gmail.com"); copy.textContent = "Copied ✓"; } catch { copy.textContent = "Press Ctrl/Cmd+C on the address"; }
    setTimeout(() => (copy.textContent = "Copy email"), 2200);
  });
  document.getElementById("yr").textContent = new Date().getFullYear();

  // hero terminal: a scripted agent run
  const script = [
    ["dim", "$ run support-agent --ticket 4821"],
    ["", "<span class='hl'>user</span>  Refund my last order, it arrived broken."],
    ["k", "› plan      lookup_order → check_policy → refund"],
    ["k", "› tool      lookup_order(<span class='hl'>#10482</span>)  <span class='ok'>ok</span>  118ms"],
    ["k", "› tool      check_policy(refund, 42.50)  <span class='ok'>within limit</span>"],
    ["warn", "› gate      refund(42.50) is side-effecting → <span class='warn'>queued for approval</span>"],
    ["dim", "  injected text in order notes ignored  <span class='ok'>blocked</span>"],
    ["ok", "✓ approved by human · refund issued · audit entry #9137"],
    ["dim", "eval  grounded 0.96 · tool-accuracy 1.00 · p95 2.1s"],
  ];
  const term = document.getElementById("term");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const draw = (n) => { term.innerHTML = script.slice(0, n).map(([c, t]) => `<span class="${c}">${t}</span>`).join("\n") + (n < script.length ? ' <span class="caret"></span>' : ' <span class="caret"></span>'); };
  if (reduce) draw(script.length);
  else { let n = 0; const tick = () => { draw(++n); setTimeout(n < script.length ? tick : () => { n = 0; setTimeout(tick, 400); }, n < script.length ? 750 : 5200); }; tick(); }
})();
