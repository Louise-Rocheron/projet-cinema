const urlAPI = "https://www.omdbapi.com/?apikey=20dbdc93";
async function recupereDonnees(url){
    const reponse = await fetch(url);
    if (!reponse.ok)throw new Error("erreur HTTP" + reponse.status)
    return reponse.json();
}
async function getMovie(id) {
    const adresse = urlAPI + "&i=" + id +"&plot=full"

    try {
        const film = await recupereDonnees(adresse);
        return film;
    } catch (erreur) {
        console.error("Erreur", erreur);
        return null;
    }
}

const parametres = new URLSearchParams(window.location.search);
const id = parametres.get("id");

const zoneFilm = document.getElementById("movie")

function afficherDetails(film) {
    const titre = document.createElement("h1");
    titre.textContent = film.Title

    const image = document.createElement("img");
    if (film.Poster !=="N/A") {
        image.src = film.Poster;
    } else {
        image.src = "https://placehold.co/300x450?text=pas+d+affiche";
    }
    image.alt = "Affiche de " + film.Title

    const resume = document.createElement("p");
    resume.textContent = "Résumé :" + film.Plot;

    const genre = document.createElement("p");
    genre.textContent = "Genre :" + film.Genre;

    const acteurs = document.createElement("p");
    acteurs.textContent = "Acteurs :" + film.Actors;

    zoneFilm.appendChild(titre);
    zoneFilm.appendChild(image);
    zoneFilm.appendChild(resume);
    zoneFilm.appendChild(genre);
    zoneFilm.appendChild(acteurs)

}
async function chargerFilm() {
    const film = await getMovie(id)
    if (film === null || film.Response === "False") {
        zoneFilm.textContent = "Film introuvable";
        return;
    }
    afficherDetails(film);
}
chargerFilm()