import { getAssets, createAsset } from "./api.js";

function zeigeListe(assets) {
  const liste = document.querySelector("#asset-liste");
  liste.innerHTML = "";
  for (const asset of assets) {
    const li = document.createElement("li");
    li.textContent = `${asset.name} – ${asset.type} – ${asset.status}`;
    liste.appendChild(li);
  }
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
      await createAsset({
        name: document.querySelector("#name").value,
        description: document.querySelector("#description").value,
        type: document.querySelector("#type").value,
        status: document.querySelector("#status").value,
      });
      event.target.reset();
      await aktualisiereListe();
    });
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

    <button type="submit">Speichern</button>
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
