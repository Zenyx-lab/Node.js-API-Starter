const base = "/api/assets";

export async function getAssets() {
  const response = await fetch(base); // Adresse
  const data = await response.json(); // liest den Body der Antwort
  if (!response.ok) {
    throw new Error("Anfrage fehlgeschlagen");
  }
  return data;
}
export async function getAsset(id) {
  const response = await fetch(base + "/" + id); // Adresse
  const data = await response.json(); // liest den Body der Antwort
  if (!response.ok) {
    throw new Error("Anfrage fehlgeschlagen");
  }
  return data;
}
export async function createAsset(asset) {
  const response = await fetch(base, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(asset), // Objekt wird zu Text
  });
  const data = await response.json(); // liest den Body der Antwort
  if (!response.ok) {
    throw new Error("Anfrage fehlgeschlagen");
  }
  return data;
}

export async function updateAsset(id, input) {
  const response = await fetch(base + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await response.json(); // liest den Body der Antwort
  if (!response.ok) {
    throw new Error("Anfrage fehlgeschlagen");
  }
  return data;
}
export async function deleteAsset(id) {
  const response = await fetch(base + "/" + id, { method: "DELETE" });
  if (!response.ok) {
    throw new Error("Anfrage fehlgeschlagen");
  }
}
