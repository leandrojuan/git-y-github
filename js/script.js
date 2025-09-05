const nombre = document.getElementById("nombre");
const apellido = document.getElementById("apellido");
const email = document.getElementById("email");
const fechaNacimiento = document.getElementById("fecha-nacimiento");
const pais = document.getElementById("pais");
const warnings = document.getElementById("warnings");
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let messages = "";

    // Validación para nombre
    if (
        !nombre.value ||
        nombre.value.length < 3 ||
        nombre.value.length > 50 ||
        !/^[a-zA-Z ]+$/.test(nombre.value)
    ) {
        messages += "El nombre es obligatorio y debe tener letras.<br>";
    }

    // Validación para apellido
    if (
        !apellido.value ||
        apellido.value.length < 3 ||
        apellido.value.length > 50 ||
        !/^[a-zA-Z ]+$/.test(apellido.value)
    ) {
        messages += "El apellido es obligatorio y debe tener letras.<br>";
    }

    // Validación para email
    if (
        !email.value ||
        email.value.length < 5 ||
        email.value.length > 100 ||
        !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email.value)
    ) {
        messages += "El email es obligatorio y debe ser válido.<br>";
    }

    // Validación para fecha de nacimiento
    if (
        !fechaNacimiento.value ||
        fechaNacimiento.value < "1900-01-01" ||
        fechaNacimiento.value > "2025-08-28"
    ) {
        messages += "La fecha de nacimiento es obligatoria y debe estar entre 1900-01-01 y 2025-08-28.<br>";
    }

    // Validación para país
    if (
        !pais.value ||
        !/^[A-Za-z]+$/.test(pais.value)
    ) {
        messages += "El país es obligatorio y debe contener solo letras.<br>";
    }

    if (messages.length > 0) {
        warnings.innerHTML = messages;
        warnings.style.display = "block";
    } else {
        warnings.style.display = "none";
        form.submit();
    }
});
