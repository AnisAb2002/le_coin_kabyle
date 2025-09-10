document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.contact-form form');
    const emailField = document.querySelector('#email');

    form.addEventListener('submit', function (event) {
        const email = emailField.value;

        // Validation simple de l'email
        if (!email.includes('@') || !email.includes('.')) {
            event.preventDefault(); // Empêche l'envoi du formulaire
            alert('Veuillez entrer une adresse e-mail valide.');
        }
    });
});
