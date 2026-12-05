/* Shared helpers for the storybook pages: a row per variant, a small word over each state. */
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const STS=["default","pressed","disabled"];
const kv=(title,h)=>`<div class="kvr"><b>${title}</b>${h}</div>`;
const kl=(lab,h)=>`<span class="kl"><em>${lab}</em>${h}</span>`;
const states=(f,list=STS)=>`<div class="kr">${list.map(s=>kl(cap(s),f(s))).join("")}</div>`;
