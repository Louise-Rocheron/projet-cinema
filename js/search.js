const urlAPI = "https://www.omdbapi.com/?apikey=20dbdc93";
async function recupereDonnees(url){
    const reponse = await fetch(url);
    if (!reponse.ok)throw new Error("erreur HTTP" + reponse.status)
    return reponse.json();
}
async function searchMmovies(mot,page = 1) {
    const adresse = urlAPI + "&s=" + mot + "&type=movie&page=" + page;
    try {
        const donnees = await recupereDonnees(adresse);
        if (donnees.Response === "False"){
            return[]
        }
        return donnees.Search;
    } catch (erreur) {
        console.error("Erreur", erreur);
        return []
    }
}

const champ = document.getElementById("search-input");
const zoneResultats = document.getElementById("results")
const boutonPlus = document.getElementById("load-more")

let page = 1

function afficherFilm(films) {
    films.forEach(function(film) {
        const carte = document.createElement("article");
        const image = document.createElement("img");
        if (film.Poster !== "N/A") {
            image.src = film.Poster;
        } else {
            image.src = "https://placehold.co/200x300?text=pas+d+affiche";
        }
        image.alt = "Affiche de" + film.Title;
        const titre = document.createElement("h3");
        titre.textContent = film.Title

        const lien = document.createElement("a");
        lien.href = "movie.html?id=" + film.imdbID;
        lien.textContent = "En savoir plus";

        carte.appendChild(image);
        carte.appendChild(titre);
        carte.appendChild(lien)
        zoneResultats.appendChild(carte)
    });
}

async function lancerRecherche(){
    const mot = champ.value.trim()

    page = 1;
    zoneResultats.innerHTML = "";
    boutonPlus.hidden = true;

    if (mot === "") {
        return;
    }

    const films = await searchMmovies(mot,page)

    if (mot !== champ.value.trim()) {
        return;
    }
    afficherFilm(films);
    boutonPlus.hidden = films.length < 10;

}

async function chargerPlus() {
    const mot = champ.value.trim();
    page = page + 1
    const films = await searchMmovies(mot, page);
    afficherFilm(films);
    boutonPlus.hidden= films.length < 10;
}
champ.addEventListener("input", lancerRecherche);
boutonPlus.addEventListener("click", chargerPlus);