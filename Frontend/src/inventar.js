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
  document.querySelector("#asset-form").reset();
  document.querySelector("#speichern-button").textContent = "Speichern";
}

async function aktualisiereListe() {
  zeigeListe(await getAssets());
}

export async function initInventar() {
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
  <form id="asset-form">
    <label for="name">Name</label>
    <input id="name" name="name" type="text" required maxlength="200" />

    <label for="description">Beschreibung</label>
    <textarea id="description" name="description" maxlength="1000"></textarea>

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
  <ul id="asset-liste">
    <li>
      <button type="button">Bearbeiten</button>
    </li>
  </ul>

  <a href="#">Zurück zur Startseite</a>
</main>
`;
