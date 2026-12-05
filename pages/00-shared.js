/* The screen shell: status bar and section label. Every part comes from components/. */
const sb=tok=>`<div class="sb"${t({fg:tok})}><span>9:41</span><i></i><span><em></em><b></b></span></div>`;
const seclbl=s=>`<div class="slbl" style="padding:var(--unit-4) var(--page-padding-x) var(--unit-2)"${t({fg:"text.subtle"})}>${s}</div>`;
/* each file in pages/ adds one page of the sheet here, in file order */
const SHEET=[];
