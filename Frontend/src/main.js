import "./style.css";
import { initInventar, inventarSeite } from "./inventar.js";

if (location.pathname !== "/") {
  //redirect so the programm works as intendet
  location.replace("/");
}

const startSeite = `
<main>
  <header>
    <h1>AssetHub</h1>
    <p>Inventarverwaltung für IT-Geräte</p>
  </header>
  <a class="button" href="#inventar">Zur Inventarverwaltung</a>
</main>
`;

// zeigt die Seite, die zur Adresse passt
function zeigeSeite() {
  if (location.hash === "#inventar") {
    document.querySelector("#app").innerHTML = inventarSeite;
    initInventar();
  } else {
    document.querySelector("#app").innerHTML = startSeite;
  }
}

window.addEventListener("hashchange", zeigeSeite);
zeigeSeite();
