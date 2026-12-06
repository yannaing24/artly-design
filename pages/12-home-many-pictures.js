/* Box "Home", one more screen: posts with multiple pictures. It sits in the tinted group "Edge cases" (see the map in 10-home.js).
   Rule (designer, 2026-12-07): a picture keeps its own shape, and only its height is limited (400). Two or more pictures are always one row that scrolls sideways, with a count.
   The real Media part draws the row; Post only passes the pictures on. The first row starts with a wide picture, so it is low. The second starts with a square one. */
sheetScreens("home",[
flowScreen("HOME-44","Home, multiple pictures",[
  "Rule: two or more pictures are one row that scrolls sideways, with a count like 1/2 or 1/10. Each picture keeps its shape.",
  "Row height: the height of the first picture at the row width minus 48, at most 400. All pictures of a row share it.",
  "The count follows the picture in view. Tap a picture: full screen (HOME-17), with the same count."],
 homeScreen(`${homeTop(0)}<div class="feed">${post(POSTS.many)}${post(POSTS.two)}</div>`),"Feed")]);
