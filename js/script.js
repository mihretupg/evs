// js/script.js

// Function to load an HTML partial into a target element
async function loadPartial(id, file) {
  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error(`Failed to load ${file}`);
    document.getElementById(id).innerHTML = await res.text();
  } catch (err) {
    console.error(err);
  }
}

// App initialization after partials are loaded
function initApp() {
  console.log("All partials loaded. Initializing app...");

  // Mobile menu toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      menu.classList.toggle("hidden");
    });
  }

  // Search functionality
  const searchBtn = document.getElementById("search-btn");
  const searchInput = document.getElementById("location-search");

  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
      alert(`Searching for: ${searchInput.value}`);
    });
  }

  // Current location button
  const locationBtn = document.querySelector(".current-location-btn");
  if (locationBtn) {
    locationBtn.addEventListener("click", () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            alert(`Your location: ${latitude}, ${longitude}`);
          },
          () => alert("Unable to retrieve location.")
        );
      }
    });
  }

  // Initialize Leaflet Map
  const mapElement = document.getElementById("map");
  if (mapElement) {
    const map = L.map("map").setView([9.03, 38.74], 13); // Addis Ababa

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
    }).addTo(map);

    // Example station marker
    L.marker([9.03, 38.74])
      .addTo(map)
      .bindPopup("<b>Green Energy Hub</b><br>Available Now");
  }
}

// Main function: load partials, then init app
(async function () {
  await loadPartial("header", "partials/header.html");
  await loadPartial("hero", "partials/hero.html");
  await loadPartial("main", "partials/main.html");
  await loadPartial("features", "partials/features.html");
  await loadPartial("download-app", "partials/download-app.html");
  await loadPartial("footer", "partials/footer.html");

  initApp();
})();
