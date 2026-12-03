
const formulaire = document.getElementById("contactForm");

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || message === "") {
        alert("Veuillez remplir tous les champs du formulaire !");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Veuillez entrer une adresse e-mail valide !");
        return;
    }

    alert("Merci " + nom + " ! Votre message a bien été envoyé merci!.");

    formulaire.reset();
});
