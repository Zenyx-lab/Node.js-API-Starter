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
      <strong>Notebook 01</strong> – Laptop – Verfügbar
      <button type="button">Bearbeiten</button>
    </li>
  </ul>

  <a href="#">Zurück zur Startseite</a>
</main>
`;
