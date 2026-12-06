/* Loads the shared files with a fresh address every time, so the browser never shows an old copy of them.
   Every rough screen has one line in its head: <script src="load.js"></script> */
(function(){var v="?v="+Date.now();document.write('<link rel="stylesheet" href="shared.css'+v+'"><script src="shared.js'+v+'"><\/script>')})();
