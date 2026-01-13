function conversion ()
{
    decimal = document.getElementById("decimal");
    binaire = document.getElementById("binaire");
    hexadecimal = document.getElementById("hexadecimal");

    if (decimal.value != '')
    {
        conversionDecimal();
    }
    else if (binaire.value != '')
    {
        conversionBinaire();
    }
    else if (hexadecimal.value != '')
    {
        conversionHexadecimal();
    }
}

function conversionDecimal ()
{
    hexadecimal.value = (decimal.value - 0).toString(16);
    binaire.value = (decimal.value - 0).toString(2);
}

function conversionBinaire ()
{
    decimal.value = parseInt(binaire.value, 2);
    hexadecimal.value = (decimal.value - 0).toString(16);
}

function conversionHexadecimal ()
{
    decimal.value = parseInt(hexadecimal.value, 16);
    binaire.value = (decimal.value - 0).toString(2);
}

let compteurClics = 0;
const pet = new Audio("Bruit-pet.mp3");
function effacer() {
    compteurClics++;
    pet.currentTime = 0;
    pet.play();
    if (compteurClics === 5) {
        document.getElementById("decimal").value = "";
        document.getElementById("binaire").value = "";
        document.getElementById("hexadecimal").value = "";
        compteurClics = 0;
    }
}

// Bouton fuyant
let clics = 0;

function fuir() {
    const bouton = document.getElementById("bouton");
    const surprise = document.getElementById("surprise");

    clics++;

    // Déplacement aléatoire
    bouton.style.left = Math.random() * 300 + "px";
    bouton.style.top = Math.random() * 300 + "px";

    if (clics === 5) {
        surprise.innerHTML = '<img src="fun.jpg" alt="Surprise">';
        bouton.remove();
    }
}
