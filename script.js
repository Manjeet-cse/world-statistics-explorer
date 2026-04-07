const API_URL = "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital";

const countriesBox = document.getElementById("countries");
const loader = document.getElementById("loader");

const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region");
const sortSelect = document.getElementById("sort");

let allCountries = [];

async function fetchCountries() {
    loader.style.display = "block";

    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        allCountries = data;
        showCountries(allCountries);
    } catch (err) {
        countriesBox.innerHTML = "Error loading data";
    } finally {
        loader.style.display = "none";
    }
}

function showCountries(data) {
    countriesBox.innerHTML = "";

    data.map((item) => {
        const card = `
            <div class="card">
                <img src="${item.flags.png}">
                <h3>${item.name.common}</h3>
                <p>Region: ${item.region}</p>
                <p>Population: ${item.population}</p>
                <p>Capital: ${item.capital ? item.capital[0] : "N/A"}</p>
            </div>
        `;

        countriesBox.innerHTML += card;
    });
}

function applyFilters() {
    let filtered = allCountries;

    const searchText = searchInput.value.toLowerCase();
    filtered = filtered.filter(c =>
        c.name.common.toLowerCase().includes(searchText)
    );

    const region = regionSelect.value;
    if (region) {
        filtered = filtered.filter(c => c.region === region);
    }

    const sort = sortSelect.value;
    if (sort === "pop-asc") {
        filtered = filtered.sort((a, b) => a.population - b.population);
    } else if (sort === "pop-desc") {
        filtered = filtered.sort((a, b) => b.population - a.population);
    }

    showCountries(filtered);
}

searchInput.addEventListener("input", applyFilters);
regionSelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);