/* la palette segue la stagione: inverno dic-feb, primavera mar-mag, estate giu-ago, autunno set-nov */
(function () {
  var m = new Date().getMonth();
  var s = m === 11 || m < 2 ? 'inverno' : m < 5 ? 'primavera' : m < 8 ? 'estate' : 'autunno';
  document.documentElement.setAttribute('data-theme', s);
})();
