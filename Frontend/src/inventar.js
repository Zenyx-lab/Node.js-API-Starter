import { getAssets, getAsset, createAsset, updateAsset, deleteAsset } from "./api.js";

// ID des Geräts, das gerade bearbeitet wird (null = neues Gerät anlegen)
let bearbeiteId = null;

function zeigeListe(assets) {
  const liste = document.querySelector("#asset-liste");
  liste.innerHTML = "";
  for (const asset of assets) {
    const li = document.createElement("li");
    li.textContent = `${asset.id} – ${asset.name} – ${asset.type} – ${asset.status} `;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Bearbeiten";
    button.addEventListener("click", () => starteBearbeiten(asset));

    li.appendChild(button);
    liste.appendChild(li);
  }
}

function starteBearbeiten(asset) {
  bearbeiteId = asset.id;
  document.querySelector("#name").value = asset.name;
  document.querySelector("#description").value = asset.description;
  document.querySelector("#type").value = asset.type;
  document.querySelector("#status").value = asset.status;
  document.querySelector("#speichern-button").textContent = "Änderungen speichern";
}

function beendeBearbeiten() {
  bearbeiteId = null;
  zeigeFeldFehler({});
  document.querySelector("#asset-form").reset();
  document.querySelector("#speichern-button").textContent = "Speichern";
}

// alle Geräte von der API; Suche und Filter arbeiten auf dieser Kopie
let alleGeraete = [];
// Fehlertext beim Laden (null = Laden hat funktioniert)
let ladeFehler = null;

// Lade-, Leer- oder Fehlermeldung über der Liste
function zeigeListenStatus(text, art = "info") {
  const status = document.querySelector("#liste-status");
  status.textContent = text;
  status.className = art;
  status.hidden = text === "";
}

// Wendet Suche und Filter auf alleGeraete an
function aktualisiereAnsicht() {
  if (ladeFehler) {
    zeigeListe([]);
    zeigeListenStatus(ladeFehler, "fehler");
    return;
  }
  const suche = document.querySelector("#suche").value.trim().toLowerCase();
  const typ = document.querySelector("#filter-typ").value;
  const status = document.querySelector("#filter-status").value;

  const treffer = alleGeraete.filter(
    (asset) =>
      asset.name.toLowerCase().includes(suche) &&
      (typ === "" || asset.type === typ) &&
      (status === "" || asset.status === status),
  );

  zeigeListe(treffer);
  if (alleGeraete.length === 0) {
    zeigeListenStatus("Noch keine Geräte vorhanden.");
  } else if (treffer.length === 0) {
    zeigeListenStatus("Keine Treffer für Suche und Filter.");
  } else {
    zeigeListenStatus("");
  }
}

async function aktualisiereListe() {
  zeigeListenStatus("Lade Geräte …");
  try {
    alleGeraete = await getAssets();
    ladeFehler = null;
  } catch (error) {
    alleGeraete = [];
    ladeFehler = "Fehler beim Laden: " + error.message + ". Läuft das Backend?";
  }
  aktualisiereAnsicht();
}

// Prüft die Eingaben gegen die API-Regeln (docs/API.md)
function pruefeEingaben(daten) {
  const fehler = {};
  if (!daten.name.trim()) {
    fehler.name = "Name darf nicht leer sein.";
  } else if (daten.name.length > 200) {
    fehler.name = "Name darf höchstens 200 Zeichen haben.";
  }
  if (daten.description.length > 1000) {
    fehler.description = "Beschreibung darf höchstens 1000 Zeichen haben.";
  }
  return fehler;
}

// Zeigt Feldfehler unter den Eingabefeldern; {} löscht alle Meldungen
function zeigeFeldFehler(fehler) {
  for (const feld of ["name", "description"]) {
    const element = document.querySelector("#" + feld + "-fehler");
    element.textContent = fehler[feld] ?? "";
    element.hidden = !fehler[feld];
  }
}

export async function initInventar() {
  document.querySelector("#suche").addEventListener("input", aktualisiereAnsicht);
  document.querySelector("#filter-typ").addEventListener("change", aktualisiereAnsicht);
  document.querySelector("#filter-status").addEventListener("change", aktualisiereAnsicht);
  document.querySelector("#filter-form").addEventListener("submit", (event) => {
    // verhindert das Neuladen bei Enter in der Suche
    event.preventDefault();
  });
  document.querySelector("#filter-reset").addEventListener("click", () => {
    document.querySelector("#filter-form").reset();
    aktualisiereAnsicht();
  });

  await aktualisiereListe();

  document
    .querySelector("#asset-form")
    .addEventListener("submit", async (event) => {
      event.preventDefault();
      const daten = {
        name: document.querySelector("#name").value,
        description: document.querySelector("#description").value,
        type: document.querySelector("#type").value,
        status: document.querySelector("#status").value,
      };
      const fehler = pruefeEingaben(daten);
      zeigeFeldFehler(fehler);
      if (Object.keys(fehler).length > 0) return;
      daten.name = daten.name.trim();

      try {
        if (bearbeiteId) {
          await updateAsset(bearbeiteId, daten);
        } else {
          await createAsset(daten);
        }
        beendeBearbeiten();
        await aktualisiereListe();
      } catch (error) {
        zeigeErgebnis("Fehler: " + error.message);
      }
    });

  document
    .querySelector("#id-form")
    .addEventListener("submit", async (event) => {
      // verhindert das Neuladen der Seite
      event.preventDefault();
      const id = document.querySelector("#asset-id").value;
      try {
        if (event.submitter.id === "suchen-button") {
          const asset = await getAsset(id);
          zeigeErgebnis(`${asset.name} – ${asset.type} – ${asset.status}`);
        } else {
          await deleteAsset(id);
          if (id === bearbeiteId) beendeBearbeiten();
          zeigeErgebnis("Gerät gelöscht");
          await aktualisiereListe();
        }
      } catch (error) {
        zeigeErgebnis("Fehler: " + error.message);
      }
    });
}

function zeigeErgebnis(text) {
  document.querySelector("#such-ergebnis").textContent = text;
}
export const inventarSeite = `
<main>
  <h1>Inventar</h1>

  <h2>Gerät suchen oder löschen</h2>
  <form id="id-form">
    <label for="asset-id">ID</label>
    <input id="asset-id" type="text" required />

    <button type="submit" id="suchen-button">Suchen</button>
    <button type="submit" id="löschen-button">Löschen</button>
  </form>
  <p id="such-ergebnis"></p>
  <h2>Neues Gerät</h2>
  <form id="asset-form" novalidate>
    <label for="name">Name</label>
    <input id="name" name="name" type="text" maxlength="200" />
    <p id="name-fehler" class="feld-fehler" hidden></p>

    <label for="description">Beschreibung</label>
    <textarea id="description" name="description" maxlength="1000"></textarea>
    <p id="description-fehler" class="feld-fehler" hidden></p>

    <label for="type">Typ</label>
    <select id="type" name="type" required>
      <option value="laptop">Laptop</option>
      <option value="monitor">Monitor</option>
      <option value="other">Anderes</option>
    </select>

    <label for="status">Status</label>
    <select id="status" name="status" required>
      <option value="available">Verfügbar</option>
      <option value="loaned">Ausgeliehen</option>
    </select>

    <button type="submit" id="speichern-button">Speichern</button>
  </form>

  <h2>Geräte</h2>
  <form id="filter-form">
    <label for="suche">Suche nach Name</label>
    <input id="suche" type="search" placeholder="z. B. Notebook" />

    <label for="filter-typ">Typ</label>
    <select id="filter-typ">
      <option value="">Alle Typen</option>
      <option value="laptop">Laptop</option>
      <option value="monitor">Monitor</option>
      <option value="other">Anderes</option>
    </select>

    <label for="filter-status">Status</label>
    <select id="filter-status">
      <option value="">Alle Status</option>
      <option value="available">Verfügbar</option>
      <option value="loaned">Ausgeliehen</option>
    </select>

    <button type="button" id="filter-reset">Filter zurücksetzen</button>
  </form>
  <p id="liste-status" class="info" hidden></p>
  <ul id="asset-liste"></ul>

  <a href="#">Zurück zur Startseite</a>
</main>
`;
