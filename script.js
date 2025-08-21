// Obtener el contenedor donde se mostrarán los planetas
const grid = document.getElementById("planet-grid");

if (grid) {
  fetch("https://dragonball-api.com/api/planets")
    .then(response => response.json())
    .then(data => {
      data.items.forEach(planet => {
        const card = document.createElement("div");
        card.classList.add("planet-card");

        const img = document.createElement("img");
        img.src = planet.image;
        img.alt = planet.name;

        const name = document.createElement("h2");
        name.textContent = planet.name;

        const link = document.createElement("a");
        link.href = `detalle.html?id=${planet.id}`;
        link.textContent = "Ver más";

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(link);

        grid.appendChild(card);
      });
    })
    .catch(error => {
      console.error("Ocurrió un error al obtener los planetas:", error);
    });
}
