// Metti qui la tua email e il tuo LinkedIn quando vuoi mostrarli
const MIA_EMAIL = '';
const MIO_LINKEDIN = '';


/* ---- TEMA CHIARO E SCURO ---- */

const pagina = document.querySelector('html');
const bottoneTema = document.getElementById('tema');

// il tema passa da una pagina all'altra dentro l'indirizzo
const indirizzo = new URL(window.location.href);
if (indirizzo.searchParams.get('tema') === 'dark') {
    pagina.setAttribute('data-bs-theme', 'dark');
}

// aggiorno i link verso le altre pagine del sito
const aggiornaLink = () => {
    const tema = pagina.getAttribute('data-bs-theme');
    document.querySelectorAll('.porta-tema').forEach((link) => {
        const url = new URL(link.href);
        url.searchParams.set('tema', tema);
        link.href = url.href;
    });
};

aggiornaLink();

if (bottoneTema) {
    bottoneTema.addEventListener('click', () => {
        const scuro = pagina.getAttribute('data-bs-theme') === 'dark';
        pagina.setAttribute('data-bs-theme', scuro ? 'light' : 'dark');
        aggiornaLink();
    });
}

document.querySelectorAll('.anno').forEach((el) => {
    el.textContent = new Date().getFullYear();
});


// sul telefono il menu si richiude dopo aver scelto una voce
document.querySelectorAll('#menu .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
        document.getElementById('menu').classList.remove('show');
    });
});


/* ---- PROGETTI ---- */

class Progetto {
    constructor(dati) {
        this.settimana = dati.settimana;
        this.titolo = dati.titolo;
        this.tipo = dati.tipo;
        this.descrizione = dati.descrizione;
        this.imparato = dati.imparato;
        this.tecnologie = dati.tecnologie;
        this.filtri = dati.filtri;
        this.immagine = dati.immagine;
        this.github = dati.github;
    }

    // l'immagine del progetto, oppure un riquadro col titolo se non c'è
    copertina() {
        if (this.immagine) {
            return `<img class="anteprima" src="./Progetto assets/anteprime/${this.immagine}" alt="Anteprima di ${this.titolo}">`;
        }
        return `<div class="anteprima senza"><i class="fa-solid fa-circle-question"></i>${this.titolo}</div>`;
    }

    etichette() {
        return this.tecnologie.map((t) => `<li>${t}</li>`).join('');
    }

    linkGitHub() {
        if (this.github) {
            return `<a class="btn btn-sm btn-oro" href="${this.github}" target="_blank" rel="noreferrer"><i class="fa-brands fa-github me-1"></i> Vedi su GitHub</a>`;
        }
        return '<span class="senza-link">Codice non ancora su GitHub</span>';
    }

    creaScheda() {
        const scheda = document.createElement('article');
        scheda.className = 'scheda';
        scheda.innerHTML = `
            ${this.copertina()}
            <div class="scheda-testo">
                <p class="quando">Settimana ${this.settimana}, ${this.tipo}</p>
                <h3>${this.titolo}</h3>
                <p class="descrizione">${this.descrizione}</p>
                <ul class="etichette">${this.etichette()}</ul>
                <button type="button" class="btn btn-sm btn-contorno me-1" data-bs-toggle="modal" data-bs-target="#dettagli">Dettagli</button>
                ${this.linkGitHub()}
            </div>`;

        // Bootstrap apre la modale, io la riempio con questo progetto
        scheda.querySelector('[data-bs-toggle="modal"]').addEventListener('click', () => {
            document.getElementById('titolo-dettagli').textContent = this.titolo;
            document.getElementById('corpo-dettagli').innerHTML = `
                ${this.copertina()}
                <p class="mt-3">${this.descrizione}</p>
                <p><b>Cosa mi ha lasciato:</b> ${this.imparato}</p>
                <ul class="etichette">${this.etichette()}</ul>
                ${this.linkGitHub()}`;
        });

        return scheda;
    }

    creaRiga() {
        const riga = document.createElement('div');
        riga.className = 'accordion-item';
        riga.innerHTML = `
            <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#riga-${this.settimana}">
                    Settimana ${this.settimana}: ${this.titolo}
                </button>
            </h2>
            <div id="riga-${this.settimana}" class="accordion-collapse collapse">
                <div class="accordion-body">
                    ${this.copertina()}
                    <p class="mt-3">${this.descrizione}</p>
                    <p><b>Cosa mi ha lasciato:</b> ${this.imparato}</p>
                    <ul class="etichette">${this.etichette()}</ul>
                    ${this.linkGitHub()}
                </div>
            </div>`;
        return riga;
    }
}

const striscia = document.getElementById('striscia');
const elenco = document.getElementById('elenco');

// ogni scheda resta sullo schermo circa 7 secondi
const SECONDI = 7;

let tutti = [];
let visibili = [];

// Come il carosello della settimana 5: le schede sono scritte due volte e il nastro
// scorre fino a metà, così quando ricomincia il salto non si vede
const riempiStriscia = (lista, partenza) => {
    visibili = lista;

    // con pochi progetti li ripeto, così la striscia è sempre piena
    let gruppo = [...lista];
    while (gruppo.length < 5) {
        gruppo = [...gruppo, ...lista];
    }

    const nastro = document.createElement('div');
    nastro.className = 'nastro';
    nastro.style.animationDuration = `${gruppo.length * SECONDI}s`;
    // ritardo negativo: l'animazione parte già avanti, dalla scheda che voglio
    nastro.style.animationDelay = `-${partenza * SECONDI}s`;

    gruppo.forEach((p) => nastro.appendChild(p.creaScheda()));

    // la seconda copia serve solo a chi guarda
    gruppo.forEach((p) => {
        const copia = p.creaScheda();
        copia.setAttribute('aria-hidden', 'true');
        copia.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
        nastro.appendChild(copia);
    });

    striscia.innerHTML = '';
    striscia.appendChild(nastro);
};

// bottoncini 1, 2, 3... per andare a una settimana
const creaSettimane = () => {
    const contenitore = document.getElementById('settimane');
    tutti.forEach((p) => {
        const bottone = document.createElement('button');
        bottone.type = 'button';
        bottone.textContent = p.settimana;
        bottone.title = p.titolo;
        bottone.setAttribute('aria-label', `Settimana ${p.settimana}, ${p.titolo}`);
        bottone.dataset.filtri = p.filtri;

        bottone.addEventListener('click', () => {
            riempiStriscia(visibili, visibili.indexOf(p));

            // lo tengo fermo qualche secondo, poi riparte
            const nastro = striscia.querySelector('.nastro');
            nastro.classList.add('fermo');
            setTimeout(() => nastro.classList.remove('fermo'), 5000);
        });

        contenitore.appendChild(bottone);
    });
};

const attivaFiltri = () => {
    const bottoni = document.querySelectorAll('.filtro');

    bottoni.forEach((bottone) => {
        bottone.addEventListener('click', () => {
            const scelto = bottone.dataset.filtro;

            bottoni.forEach((b) => b.classList.remove('attivo'));
            bottone.classList.add('attivo');

            const giusti = tutti.filter((p) => scelto === 'tutti' || p.filtri.includes(scelto));
            riempiStriscia(giusti, 0);

            // nascondo i numeri che non c'entrano
            document.querySelectorAll('#settimane button').forEach((el) => {
                const giusto = scelto === 'tutti' || el.dataset.filtri.includes(scelto);
                el.classList.toggle('d-none', !giusto);
            });
        });
    });
};

const caricaProgetti = async () => {
    const contenitore = striscia || elenco;
    if (!contenitore) return;

    try {
        const risposta = await fetch('./Progetto assets/progetti.json');
        if (!risposta.ok) throw new Error(`Errore ${risposta.status}`);

        const dati = await risposta.json();
        const progetti = dati.map((d) => new Progetto(d));

        if (striscia) {
            tutti = progetti;
            riempiStriscia(tutti, 0);
            creaSettimane();
            attivaFiltri();
        } else {
            progetti.forEach((p) => elenco.appendChild(p.creaRiga()));
        }
    } catch (errore) {
        console.log(errore);
        contenitore.innerHTML = '<p class="alert alert-warning">Non riesco a caricare i progetti. Apri la pagina con Live Server e ricarica.</p>';
    }
};

caricaProgetti();


/* ---- CARTA DI PRESENTAZIONE ---- */

const gira = document.getElementById('gira');

if (gira) {
    gira.addEventListener('click', () => {
        document.getElementById('fronte').classList.toggle('d-none');
        document.getElementById('retro').classList.toggle('d-none');
    });
}


/* ---- FORM DEI CONTATTI ---- */

const modulo = document.getElementById('modulo');

if (modulo) {
    modulo.addEventListener('submit', (e) => {
        e.preventDefault();
        const avviso = document.getElementById('avviso');

        // senza un indirizzo non posso preparare la mail: lo dico chiaramente
        if (!MIA_EMAIL) {
            avviso.textContent = 'Il modulo non è ancora collegato alla mia email, quindi il messaggio non parte. Scrivimi su Instagram o GitHub.';
            avviso.classList.remove('d-none');
            return;
        }

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const motivo = document.getElementById('motivo').value;
        const quando = document.getElementById('quando').value;
        const testo = document.getElementById('messaggio').value.trim();

        const mail = new URL(`mailto:${MIA_EMAIL}`);
        mail.searchParams.set('subject', `${motivo} da ${nome}`);
        mail.searchParams.set('body', `${testo}\n\n${nome}, ${email}\nRispondimi entro: ${quando || 'quando puoi'}`);

        // nelle mail il + resterebbe scritto, quindi lo cambio in spazio 
        window.location.href = mail.href.replaceAll('+', '%20');

        setTimeout(() => {
            const grazie = new URL('grazie.html', window.location.href);
            grazie.searchParams.set('tema', pagina.getAttribute('data-bs-theme'));
            window.location.href = grazie.href;
        }, 1500);
    });
}

// il link LinkedIn compare solo se l'ho scritto sopra
const linkedin = document.getElementById('linkedin');
if (linkedin && MIO_LINKEDIN) {
    linkedin.href = MIO_LINKEDIN;
    linkedin.classList.remove('d-none');
}
