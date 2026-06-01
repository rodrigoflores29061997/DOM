//console.log(document); ->Imprime la pagina html en consola
const clearBtn = document.getElementById("clearBtn");
const mainTitle = document.getElementById("mainTitle");

const nameIpt = document.getElementById("nameIpt");
const emailIpt = document.getElementById("EmailIpt");
const edadIpt = document.getElementById("EdadIpt");

const nameBtn = document.getElementById("nameBtn");
const emailBtn = document.getElementById("emailBtn");
const edadBtn = document.getElementById("edadBtn");

const greeting = document.getElementById("greeting");
const feedbackAlert = document.getElementById("feedbackAlert");


clearBtn.addEventListener("click", () => {
    nameIpt.value = "";
    emailIpt.value = "";
    edadIpt.value = "";
    greeting.innerText = "";
    feedbackAlert.style.display = "none";
});

nameBtn.addEventListener("click", (evento) => {
    evento.preventDefault();
    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (nameIpt.value.length < 3) {
        feedbackAlert.innerText ="El nombre debe tener al menos 3 caracteres";
        feedbackAlert.style.display = "block";
    }else if (!soloLetras.test(nameIpt.value)) {
        feedbackAlert.innerText = "El nombre solo puede contener letras";
        feedbackAlert.style.display = "block";
    }else {
        greeting.innerText=`¡Hola, ${nameIpt.value}!`;
        feedbackAlert.style.display="none";
    }
});

emailBtn.addEventListener("click", (evento) => {
    evento.preventDefault();
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatoEmail.test(emailIpt.value)) {
        feedbackAlert.innerText = "Ingresa un email válido";
        feedbackAlert.style.display = "block";
    }else {
        greeting.innerText = `Tu email es: ${emailIpt.value}`;
        feedbackAlert.style.display = "none";
    }
});

edadBtn.addEventListener("click", (evento) => {
    evento.preventDefault();

    if (isNaN(edadIpt.value)) {
        feedbackAlert.innerText = "La edad debe ser numérica";
        feedbackAlert.style.display = "block";
    }else if (Number(edadIpt.value) <= 0) {
        feedbackAlert.innerText = "La edad debe ser positiva";
        feedbackAlert.style.display = "block";   
    }else {
        greeting.innerText = `Tu edad es: ${edadIpt.value}`;
        feedbackAlert.style.display = "none";
    }
});