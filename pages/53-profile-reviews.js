/* The Reviews tab of the Artist profile (PROF-06), after the reference picture docs/references/04-ratings-reviews.png:
   the score in the middle between two laurel branches, a thin line, a row with a choice and two round buttons, then the review cards.
   The designer (2026-12-07): "PROF-06 should be like from the one I show."
   The box "Artist profile", its map (PROF_LINES) and pfScreen are in 50-profile.js. This file adds the one screen with sheetScreens, because it loads after that file.
   Real parts: Rating summary, Review card (with Card, Rating stars and Avatar), Icon button (soft: sort and star). In the storybook since 2026-12-07.
   Still a DRAFT (data-draft): the Review filter row. It stays at UI level for now: only this tab has it.
   Layout: the .pfr- classes at the end of engine/app.css. */

/* sample reviews of Kofi's subscription, newest first: [who, stars, title, text, when]. One is more critical. */
const PFRREVIEWS=[[PEOPLE[5],5,"Worth every month","The process videos alone are worth it. I learned more in a month than in a year of tutorials.","4 days ago"],
 [PEOPLE[4],3,"Good, but fewer posts lately","Only two posts last month. The brush packs are still great.","2 weeks ago"],
 [PEOPLE[2],4,"The monthly critique helps","Kofi wrote clear notes on my sketch. Kind and honest.","1 month ago"],
 [PEOPLE[3],5,"Lovely brush packs","I use the gouache set every day now.","2 months ago"]];

/* Review filter row: under a thin line. At the left a choice with a small arrow and the number of reviews under it; at the right two real Icon buttons (soft): sort (the sort icon) and filter by stars. DRAFT */
const pfrBar=()=>`<div class="pfr-bar" data-ui="Review filter row"${t({bd:"border.soft"})}><div class="pfr-pick"><b>All plans${ic("chevron","icon.subtle","s")}</b><small${t({fg:"text.subtle"})}>31 reviews</small></div>${ibtn("sort","soft")}${ibtn("star","soft")}</div>`;
/* the body of the Reviews tab */
const pfrReviews=()=>`<div class="pfr">${rsummary("Subscriber rating","4.8",`${PROF.name}'s subscription`,"212 ratings")}${pfrBar()}<div class="pfr-list">${PFRREVIEWS.map(r=>reviewCard(...r)).join("")}</div></div>`;

sheetScreens("profile",[
flowScreen("PROF-06","Profile, Reviews tab",[
  "Reviews are about the subscription. Only subscribers can write one (writing is not designed).",
  "The score is the same number as on the star chip of the profile. All plans picks one plan; the count follows it.",
  "The arrows button sorts the reviews. The star button filters them by stars. Both lists are not designed."],
 pfScreen({tab:3,body:pfrReviews()}))]);
