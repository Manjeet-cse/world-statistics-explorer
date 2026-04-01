const API_URL = "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital";

const countriesBox = document.getElementById("countries");
const loader = document.getElementById("loader");

async function fetchCountries() {
    loader.style.display = "block";

    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        showCountries(data);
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