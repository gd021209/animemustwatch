const grid = document.getElementById("animeGrid");

animeList.forEach(anime => {
  const card = document.createElement("div");
  card.className = "anime-card";

  card.innerHTML = `
    <img src="${anime.image}" alt="${anime.title}">
    <h3>${anime.title}</h3>
    <div class="stars">⭐ ${anime.rating}</div>
  `;

  card.onclick = () => {
    window.location.href = `detail.html?id=${anime.id}`;
  };

  grid.appendChild(card);
});
