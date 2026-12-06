/* ===== Cup storybook pages: one page for every part of the Cup kit. Each page draws the real part from 40-parts.js.
   The app is a phone app: no page has a hovered state. States are default, pressed, disabled, and active / on where the part has it.
   on: the color page a part sits on in the app. The stage then takes that page color. ===== */
const KITOF=n=>KIT.find(x=>x[0]==n)||(BAD.add("kit: "+n),[n,"",()=>""]);
/* the description of a page is the description of the kit */
const kitDesc=n=>KITOF(n)[1];
const kitOf=n=>KITOF(n)[2]();
const CARDW="width:358px";   /* a card on the phone: the screen is 390 wide and page.padding.x is 16 at each side */
const PGOF=p=>p.page&&p.page!="none"?"surface."+p.page:null;
const PGPROP=list=>({k:"page",label:"Page color",opts:list});
const ICONS4=["search","back","share","gear"],TABS4=["home","matches","tournament","profile"];
const CUT1="cut at the top right",CUT2="cut at the top right and the bottom left";
const PAGES={};
/* each file in components/ adds its id here, in file order: the menu is made from this list */
const COMPS=[];
