const root = document.getElementById("root");

/* ================= DISPLAY FUNCTION ================= */

function displayRestaurants(data) {
  root.innerHTML = "";

  if (data.length === 0) {
    root.innerHTML = "<h3>No restaurants found</h3>";
    return;
  }

  data.forEach(r => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="image-wrapper">
        <img src="${r.image}" onerror="this.src='placeholder.jpeg'">
        ${r.promoted ? `<span class="promoted">Promoted</span>` : ""}
        ${r.offers ? `<span class="offer">Flat ${r.offers}% OFF</span>` : ""}
      </div>

      <div class="card-content">
        <div class="card-header">
          <h3>${r.name}</h3>
          <span class="rating">${r.rating}★</span>
        </div>

        <p class="food">${r.food_type}</p>

        <div class="row">
          <span>₹${r.price_for_two} for two</span>
          <span>${r.distance} km</span>
        </div>

        <p class="location">${r.location}</p>
      </div>
    `;

    root.appendChild(card);
  });
}

/* ================= INITIAL RENDER ================= */

displayRestaurants(restaurants);

/* ================= FILTERS ================= */

document.querySelector(".filters-bar button:nth-child(3)").onclick = () =>
  displayRestaurants(restaurants.filter(r => r.rating >= 4.5));

document.querySelector(".filters-bar button:nth-child(2)").onclick = () =>
  displayRestaurants(restaurants.filter(r => r.offers > 0));

document.querySelector(".filters-bar button:nth-child(4)").onclick = () =>
  displayRestaurants(restaurants.filter(r => r.alcohol));

document.querySelector(".filters-bar button:nth-child(5)").onclick = () => {
  const hour = new Date().getHours();
  displayRestaurants(
    restaurants.filter(
      r => r.open_time <= hour && r.close_time > hour
    )
  );
};

/* ================= RESET / FILTERS BUTTON ================= */

document.querySelector(".filters-bar button:nth-child(1)").onclick = () =>
  displayRestaurants(restaurants); 