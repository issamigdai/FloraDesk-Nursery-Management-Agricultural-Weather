export async function getData() {
    const response = await fetch("./data/plants.json");
    if (!response.ok) throw new Error(`Erreur chargement produits : ${response.status}`);
    const data = await response.json();
    return data.plants;
}

