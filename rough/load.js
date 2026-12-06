/* Loads the shared files with a fresh address every time, so the browser never shows an old copy of them.
   It also loads the Inter font from Google Fonts (needs internet; with none, the system font shows).
   Every screen has one line in its head: <script src="load.js"></script> */
(function(){
  var v="?v="+Date.now();
  document.write('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"><link rel="stylesheet" href="shared.css'+v+'"><script src="icons.js'+v+'"><\/script><script src="shared.js'+v+'"><\/script>');
})();
