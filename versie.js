/* Versie van de app. Bij elke wijziging hier verhogen, samen met CACHE in sw.js (dan halen telefoons de nieuwe versie op).
   Wordt onderaan elke pagina getoond: elk element met class="app-version" krijgt dit nummer. */
var APP_VERSION = 'v175';
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('.app-version').forEach(function(e){ e.textContent = APP_VERSION; });
});
