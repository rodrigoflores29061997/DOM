//console.log(document); ->Imprime la pagina html en consola

const mainTitle = document.getElementById("mainTitle");
const nameIpt =document.getElementById("nameIpt");
const formBtn = document.getElementById("formBtn");
const greeting = document.getElementById("greeting");
const feedbackAlert = document.getElementById("feedbackAlert");



formBtn.addEventListener("click",(evento) => {
    evento.preventDefault();
    if(nameIpt.value.length === 0){
        feedbackAlert.style.display="block";
        greeting.innerText ="";
    }else{
        greeting.innerText=`¡Hola, ${nameIpt.value}!`;
        feedbackAlert.style.display="none";
    }
});