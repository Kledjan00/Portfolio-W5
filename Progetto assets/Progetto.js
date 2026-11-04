const overlay = document.getElementById('overlay');
const apriModale = document.getElementById('apriModale');
const chiudiModale = document.getElementById('chiudiModale');
const form = document.getElementById('lab');
const riepilogo = document.getElementById('riepilogo');

// Apro la modale
apriModale.addEventListener('click', function () {
    overlay.style.display = 'block';
});

// Chiudo la modale con la X
chiudiModale.addEventListener('click', function () {
    overlay.style.display = 'none';
});

// Invio del form, non cambio apgina e mostro i dati e chiudo la modale
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const dati = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        motivo: document.getElementById('motivo').value,
        data: document.getElementById('respond').value,
        messaggio: document.getElementById('mess').value,
    };

    riepilogo.style.display = 'block';
    riepilogo.textContent = 'Grazie ' + dati.nome + '! Ho ricevuto il tuo messaggio. Email: ' + dati.email +
        ' - Motivo: ' + dati.motivo + ' - Data: ' + dati.data + ' - Messaggio: ' + dati.messaggio;

    form.reset();
    overlay.style.display = 'none';
});
