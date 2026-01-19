// ELEMENTOS DEL MODAL
const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

// BOTÓN "TIP DEL DÍA"
const btnTip = document.getElementById("btnTip");

btnTip.addEventListener("click", () => {
    modalText.textContent = "Tip del día: toma al menos 2 litros de agua 💧";
    modal.style.display = "block";
});

// CERRAR MODAL
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// CERRAR MODAL AL HACER CLIC FUERA
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// FORMULARIO DE CONTACTO
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Mensaje enviado correctamente. ¡Gracias por contactarnos!");
    contactForm.reset();
});