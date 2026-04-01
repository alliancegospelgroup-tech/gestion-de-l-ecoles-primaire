let eleves = [];
let classes = [];

// ÉLÈVES
function ajouterEleve() {
    let nom = document.getElementById("nom").value;
    let age = document.getElementById("age").value;

    if (!nom || !age) return alert("Remplis les champs");

    eleves.push({ nom, age });
    afficherEleves();
}

function afficherEleves() {
    let liste = document.getElementById("listeEleves");
    if (!liste) return;

    liste.innerHTML = "";
    eleves.forEach((e, i) => {
        let li = document.createElement("li");
        li.innerHTML = `${e.nom} (${e.age} ans)
        <button onclick="supprimerEleve(${i})">❌</button>`;
        liste.appendChild(li);
    });
}

function supprimerEleve(i) {
    eleves.splice(i, 1);
    afficherEleves();
}

// CLASSES
function ajouterClasse() {
    let nom = document.getElementById("classeNom").value;

    if (!nom) return alert("Entre un nom");

    classes.push(nom);
    afficherClasses();
}

function afficherClasses() {
    let liste = document.getElementById("listeClasses");
    if (!liste) return;

    liste.innerHTML = "";
    classes.forEach((c, i) => {
        let li = document.createElement("li");
        li.innerHTML = `${c}
        <button onclick="supprimerClasse(${i})">❌</button>`;
        liste.appendChild(li);
    });
}

function supprimerClasse(i) {
    classes.splice(i, 1);
    afficherClasses();
}