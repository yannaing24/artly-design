/* Toast (Molecules): a short message that shows for a few seconds at the top of the screen, after something is done. */
COMPS.push("toast");
/* toast(text, action, icon). action: one word at the end that can be tapped ("View"), or nothing. icon: an icon name, the check by default. */
const toast=(s,action="",icon="check")=>`<div class="toast" data-c="Toast"${t({bg:"toast.bg",fg:"toast.text",bd:"toast.border"})}>${ic(icon,"toast.icon")}<span>${s}</span>${action?`<b${t({fg:"toast.action.text"})}>${action}</b>`:""}</div>`;
KIT.push(["Toast","A short message after something is done: Reposted, Saved, Posted. A pill with an icon, a short text, and one action word at the end at most. It sits at the top of the screen and leaves after a few seconds.",()=>`<div class="kr">${toast("Reposted")}${toast("Saved","View")}</div>`]);
PAGES.toast={level:"Molecules",title:"Toast",desc:kitDesc("Toast"),on:()=>null,base:1,
  props:[{k:"content",label:"Content",opts:["text only","with action"],sample:1}],
  render:p=>p.content=="with action"?toast("Saved","View"):toast("Reposted"),states:[],
  notes:{color:"The pill is toast.bg with a line toast.border. The text is toast.text, the icon toast.icon, the action word toast.action.text.",
   spacing:"12 above and below, 16 at the sides (toast.padding). 8 between the icon, the text and the action word (toast.gap). Height is not a token: 12 + 20 + 12, plus the line. On a screen it sits at the top, in the middle, 8 under the status bar. It may lie over the header tabs.",
   type:"type.label.md at weight 600, one line. The icon is 20 (size.icon.md).",
   radius:"Fully round (radius.full)."},
  usage:["Use it for a short message after something is done, like Reposted or Saved.","It shows at the top of the screen and goes away by itself after a few seconds.","With action: one word at the end at most, like View.","Keep the text to one to three words."],
  gallery:()=>kv("Content",`<div class="kr">${kl("Text only",toast("Posted"))}${kl("With action",toast("Saved","View"))}${kl("Longer text",toast("You subscribe to Sora Tanaka"))}</div>`)};
