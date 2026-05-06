const botaoEnvio = document.querySelector('#enviar');
    botaoEnvio.addEventListener('click', () => {
        alert('Formulário enviado!');
    }, {once: true});