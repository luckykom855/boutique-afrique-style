let nbArticles = 0;

function ajouterPanier() {
  nbArticles = nbArticles + 1;
  document.getElementById("compteur").innerText = nbArticles;
}