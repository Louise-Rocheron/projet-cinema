const urlAPI = "https://www.omdbapi.com/?apikey=20dbdc93";
async function recupereDonnees(url){
    const reponse = await fetch(url);
    if (!reponse.ok)throw new Error("erreur HTTP " + reponse.status)
    return reponse.json();
}
async function searchMovies(mot,numeroPage = 1,annee = ""){
    let adresse = urlAPI + "&s=" + mot + "&type=movie&page=" + numeroPage;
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
async function getMovie(id) {
    const adresse = urlAPI + "&i=" + id;
    try {
        return await recupereDonnees(adresse);
    } catch (erreur) {
        console.error("Erreur", erreur);
        return null;
    }
}

const zoneTendance = document.getElementById("tendances")
const zoneFilms = document.getElementById("movies");
const boutonPlus =document.getElementById("load-more");

let page = 1
function afficherFilm(films,zone){
    films.forEach(function (film) {
        const carte = document.createElement("article");
        const image = document.createElement("img")
        if (film.Poster !== "N/A") {
            image.src = film.Poster;
        } else {
            image.src =  "https://placehold.co/200x300?text=Pas+d+affiche"

        }

        image.alt ="Affiche de" + film.Title;

        const titre = document.createElement("h3")
        titre.textContent = film.Title;

        const resume = document.createElement("p");
        if (film.Plot !== "N/A") {
            resume.textContent = film.Plot;
        } else {
            resume.textContent = "Résumé non disponible.";
        }

        const lien = document.createElement("a");
        lien.href = "movie.html?id=" + film.imdbID;
        lien.textContent = "En savoir plus";

        carte.appendChild(image);
        carte.appendChild(titre);
        carte.appendChild(resume);
        carte.appendChild(lien);
        zone.appendChild(carte);
    });
}
async function chargerFilms() {
    const films = await searchMovies("movie", page, "2024");

    const details = await Promise.all(films.map(function (film) {
        return getMovie(film.imdbID);
    }));

    const filmsValides = details.filter(function (film) {
        return film !== null && film.Response !== "False";
    });

    afficherFilm(filmsValides, zoneFilms);
    page = page + 1;
}
boutonPlus.addEventListener("click", chargerFilms);
const filmsTendance = ["tt4154796","tt1757678","tt32558705","tt37287335"]
async function chargerTendance() {
    const details = await Promise.all(filmsTendance.map(function (id) {
        return getMovie(id);
    }));

    const filmsValides = details.filter(function (film) {
        return film !== null && film.Response !== "False";
    });

    afficherFilm(filmsValides, zoneTendance);
}

chargerTendance()