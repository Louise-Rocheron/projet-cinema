const urlAPI = "https://www.omdbapi.com/?apikey=20dbdc93";
async function recupereDonnees(url){
    const reponse = await fetch(url);
    if (!reponse.ok)throw new Error("erreur HTTP" + reponse.status)
    return reponse.json();
}
async function searchMovies(mot,page = 1,annee = ""){
    let adresse = urlAPI + "&s=" + mot + "&type=movie&page=" + page;
    if (annee !== ""){
        adresse = adresse + "&y=" + annee
    }
    try {
        const donnees = await recupereDonnees(adresse)
        if (donnees.Response === "False"){
            return[];
        }
        return donnees.Search;
    } catch (erreur) {
        console.error("Erreur", erreur);
        return[]
    }
}
const zoneFilms = document.getElementById("movies");
const boutonPlus =document.getElementById("load-more");

let page = 1
function afficherFilm(films){
    films.forEach(function (film) {
        const carte = document.createElement("article");
        const image = document.createElement("img")
        if (film.Poster !== "N/A") {
            image.src = film.Poster;
        } else {
            image.src =  "https://placehold.co/200x300?text=Pas+d+affiche"

        }

        image.alt ="Affiche de" + film.Title;

        const titre = document.createElement(("h3"))
        titre.textContent = film.Title;

        const lien = document.createElement("a");
        lien.href = "movie.html?id=" + film.imdbID;
        lien.textContent = "En savoir plus";

        carte.appendChild(image);
        carte.appendChild(titre);
        carte.appendChild(lien);
        zoneFilms.appendChild(carte);
    });
}
async function chargerFilms() {
    const films = await searchMovies("movie",page,"2024");
    afficherFilm(films);
    page = page + 1
}
chargerFilms();
boutonPlus.addEventListener("click", chargerFilms);
