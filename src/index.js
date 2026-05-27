function enviarFormulario(event) {
    event.preventDefault();
    const inputs = document.querySelectorAll('#inputs input');
    let formularioValido = true;

    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach((msg) => msg.textContent = '');

    inputs.forEach((input) => {

        if (input.value.trim() === '') {
            formularioValido = false;
            input.classList.add('invalid');
            input.classList.remove('valid');
        } else {
            input.classList.add('valid');
            input.classList.remove('invalid');
        }
    });

    const statusMessages = document.querySelectorAll('.mensagem-status');
    if (formularioValido) {
        statusMessages.forEach(status => {
            status.style.color = '#28a745';
        });
    } else {
        statusMessages.forEach(status => {
            status.textContent = 'Campos Obrigatórios *';
            status.style.color = '#dc3545'
        });
    }
}