let msg = document.getElementById("msg");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    msg.innerHTML = "Bouton cliqué !";
})


const bouton = document.getElementById('button');
const background = document.body;
bouton.addEventListener("click", () => { background.style.backgroundColor = "orange" });
bouton.addEventListener("dblclick", () => { background.style.backgroundColor = "purple" });




function verifierFormulaire() {
    let nom = document.getElementById("nom").value;
    let email = document.getElementById("email").value;

    if (nom === "") {
        alert("Le champ nom est obligatoire");
        return false;
    }

    if (email === "") {
        alert("Le champ email est obligatoire");
        return false;
    }

    if (!email.includes("@")) {
        alert("Email invalide");
        return false;
    }

    return true;
}

let box = document.getElementById("box2");
box.addEventListener("mouseover", function () {
    box.style.background = "red";
});

box.addEventListener("mouseout", function () {
    box.style.background = "gray";
});