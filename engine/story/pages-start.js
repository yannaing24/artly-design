/* ===== Cup storybook pages: one page for every part of the Cup kit. Each page draws the real part from 40-parts.js.
   The app is a phone app: no page has a hovered state. States are default, pressed, disabled, and active / on where the part has it.
   on: the color page a part sits on in the app. The stage then takes that page color. The parts on it use fixed tokens, so it looks the same in both themes, like a color page in the app. ===== */
const KITOF=n=>KIT.find(x=>x[0]==n)||(BAD.add("kit: "+n),[n,"",()=>""]);
/* the description of a page is the description of the kit. The kit says "both panels" for its light and dark panel. */
const kitDesc=n=>KITOF(n)[1].replace("in both panels","in light and dark");
const kitOf=n=>KITOF(n)[2]();
const CARDW="width:252px";   /* a card on the phone: the screen is 284 wide and page.padding.x is 16 at each side */
const PGOF=p=>p.page&&p.page!="none"?"surface."+p.page:null;
const PGPROP=list=>({k:"page",label:"Page color",opts:list});
const DEPTH={k:"depth",label:"Show",opts:["this part only","with inner parts"]};
const ICONS4=["search","back","share","gear"],TABS4=["home","matches","tournament","profile"];
const CUT1="cut at the top right",CUT2="cut at the top right and the bottom left";
const PAGES={};
/* each file in components/ adds its id here, in file order: the menu is made from this list */
const COMPS=[];
