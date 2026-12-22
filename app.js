document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initRotatingText();
    initJangkauanMap();
});

function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("kmpri-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    if (!toggleBtn) return;

    const updateLabel = () => {
        const isLight = document.body.classList.contains("light-mode");
        toggleBtn.textContent = isLight ? "🌙 Dark" : "☀️ Light";
    };

    updateLabel();

    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");
        localStorage.setItem("kmpri-theme", isLight ? "light" : "dark");
        updateLabel();
    });
}

function initRotatingText() {
    const rotatingEl = document.getElementById("rotating-text");
    if (!rotatingEl) return;

    const phrases = [
        "Program Makan Bergizi Gratis",
        "Ketahanan Pangan Nasional",
        "Pemberdayaan Petani & UMKM Lokal",
        "Distribusi Pangan Cepat & Terjaga"
    ];

    let index = 0;

    setInterval(() => {
        rotatingEl.classList.add("is-fading");

        setTimeout(() => {
            index = (index + 1) % phrases.length;
            rotatingEl.textContent = phrases[index];
            rotatingEl.classList.remove("is-fading");
        }, 300);
    }, 3200);
}

function initJangkauanMap() {
    const mapContainer = document.getElementById("map");
    if (!mapContainer || typeof L === "undefined") return;

    const map = L.map("map").setView([-2.5, 113.5], 5);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    const locations = [
        {
            name: "Kantor Pusat Surabaya",
            address: "Jl. Wisma Pagesangan 207, Kel. Pagesangan, Kec. Jambangan, Surabaya",
            coords: [-7.3266, 112.7124]
        },
        {
            name: "Gudang Operasional I",
            address: "Jl. Tembok Dukuh 132, Bubutan, Kota Surabaya",
            coords: [-7.2530, 112.7239]
        },
        {
            name: "Gudang Operasional II",
            address: "Jl. Batang Tabik Nagari Sungai Kamuyang, Kec. Luak, Kab. Lima Puluh Kota, Sumatera Barat",
            coords: [-0.2587, 100.6486]
        },
        {
            name: "Gudang Operasional III",
            address: "Bali",
            coords: [-8.4095, 115.1889]
        },
        {
            name: "Gudang Operasional IV",
            address: "Nusa Tenggara Barat (NTB)",
            coords: [-8.6529, 116.3249]
        },
        {
            name: "Gudang Operasional V",
            address: "Kalimantan Selatan",
            coords: [-3.0926, 115.2838]
        }
    ];

    const bounds = [];

    locations.forEach((loc) => {
        L.marker(loc.coords)
            .addTo(map)
            .bindPopup(`<strong>${loc.name}</strong><br>${loc.address}`);
        bounds.push(loc.coords);
    });

    map.fitBounds(bounds, { padding: [40, 40] });
}
