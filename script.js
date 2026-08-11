document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav-links");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", isOpen);
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const form = document.querySelector("#contact-form");
    if (!form) return;

    const fields = ["nombre", "apellido", "email", "telefono", "motivo", "mensaje"];

    function showError(id, message) {
        const field = document.getElementById(id);
        const error = document.getElementById(`${id}-error`);
        if (field) field.classList.add("invalid");
        if (error) error.textContent = message;
    }

    function clearErrors() {
        fields.forEach(id => {
            const field = document.getElementById(id);
            const error = document.getElementById(`${id}-error`);
            if (field) field.classList.remove("invalid");
            if (error) error.textContent = "";
        });
        document.getElementById("form-success").textContent = "";
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearErrors();
        let valid = true;

        fields.forEach(id => {
            const field = document.getElementById(id);
            if (!field.checkValidity()) {
                valid = false;
                if (field.validity.valueMissing) showError(id, "Este campo es obligatorio.");
                else if (field.validity.typeMismatch) showError(id, "Introduce un correo válido.");
                else if (field.validity.tooShort) showError(id, "El contenido es demasiado corto.");
                else if (field.validity.patternMismatch) showError(id, "Introduce un teléfono válido.");
            }
        });

        const terms = document.getElementById("terminos");
        if (!terms.checked) {
            valid = false;
            document.getElementById("form-success").textContent = "Debes aceptar los términos para continuar.";
        }

        if (valid) {
            document.getElementById("form-success").textContent =
                "¡Gracias! Tu mensaje ha sido validado correctamente. En una página real, aquí se enviaría al servidor.";
            form.reset();
        }
    });
});