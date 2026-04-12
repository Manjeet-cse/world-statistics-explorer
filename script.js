const API_URL = "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital";

const countriesBox = document.getElementById("countries");
const loader = document.getElementById("loader");

const search = document.getElementById("search");
const region = document.getElementById("region");
const sort = document.getElementById("sort");

let countries = [];

async function fetchCountries() {
    loader.style.display = "block";

    try {
        let res = await fetch(API_URL);
        let data = await res.json();

        countries = data;
        display(countries);
    } catch (e) {
        countriesBox.innerHTML = "Error loading data";
    }

    loader.style.display = "none";
}

function display(list) {
    countriesBox.innerHTML = "";

    list.map(function(c) {
        countriesBox.innerHTML += `
            <div class="card">
                <img src="${c.flags.png}">
                <h3>${c.name.common}</h3>
                <p>Region: ${c.region}</p>
                <p>Population: ${c.population}</p>
                <p>Capital: ${c.capital ? c.capital[0] : "N/A"}</p>
            </div>
        `;
    });
}

function update() {
    let result = [...countries];

    // search
    let text = search.value.toLowerCase();
    result = result.filter(c => c.name.common.toLowerCase().includes(text));

    // region
    if (region.value !== "") {
        result = result.filter(c => c.region === region.value);
    }

    // sort
    if (sort.value === "pop-asc") {
        result.sort((a, b) => a.population - b.population);
    } else if (sort.value === "pop-desc") {
        result.sort((a, b) => b.population - a.population);
    }

    display(result);
}

search.addEventListener("input", update);
region.addEventListener("change", update);
sort.addEventListener("change", update);