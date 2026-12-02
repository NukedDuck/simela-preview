// Στο live (simela-psychology.gr), στο *.pages.dev, στο *.github.io και τοπικά (localhost) το React φορτώνει από το ίδιο site (assets/vendor/), όχι από το unpkg.com.
// Οι διευθύνσεις-κλειδιά πρέπει να είναι ίδιες με τα REACT_URL / REACT_DOM_URL του support.js. Αν αλλάξει η έκδοση εκεί, αλλάζουν μαζί αυτές και τα αρχεία του assets/vendor/.
(function () {
  var h = location.hostname;
  if (h === 'simela-psychology.gr' || /\.simela-psychology\.gr$/.test(h) || /\.pages\.dev$/.test(h) || /\.github\.io$/.test(h) || h === 'localhost' || h === '127.0.0.1') {
    var cs = document.currentScript;
    var base = cs && cs.src ? new URL('vendor/', cs.src).href : '/assets/vendor/';
    window.__resources = {
      'https://unpkg.com/react@18.3.1/umd/react.production.min.js': base + 'react.production.min.js',
      'https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js': base + 'react-dom.production.min.js'
    };
  }
})();
