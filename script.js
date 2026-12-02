
/* ==============================
   AMMAZZA TEMPO
   Script principale
   ============================== */


// ELEMENTI HTML

const schermataIniziale = document.getElementById("schermata-iniziale");
const schermataNome = document.getElementById("schermata-nome");
const schermataSaluti = document.getElementById("schermata-saluti");
const schermataGiochi = document.getElementById("schermata-giochi");
const schermataSequenza = document.getElementById("schermata-sequenza");

const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");

const formNome = document.getElementById("form-nome");
const inputNome = document.getElementById("input-nome");
const messaggioBenvenuto = document.getElementById("messaggio-benvenuto");

const btnInizia = document.getElementById("btn-inizia");
const btnTornaInizio = document.getElementById("btn-torna-inizio");

const btnApriSequenza = document.getElementById("btn-apri-sequenza");
const btnTornaGiochi = document.getElementById("btn-torna-giochi");

const btnIniziaPartita = document.getElementById("btn-inizia-partita");
const btnRiprova = document.getElementById("btn-riprova");

const grigliaColori = document.getElementById("griglia-colori");

const livelloHTML = document.getElementById("livello");
const lunghezzaHTML = document.getElementById("lunghezza-sequenza");
const istruzioniHTML = document.getElementById("istruzioni-gioco");


// VARIABILI GENERALI

let nomeUtente = "";


// CAMBIO SCHERMATA

function cambiaSchermata(schermataDaMostrare) {

    const schermate = document.querySelectorAll(".schermata");

    schermate.forEach(function(schermata) {
        schermata.classList.add("hidden");
    });

    schermataDaMostrare.classList.remove("hidden");

}


// PULSANTE SI

btnSi.addEventListener("click", function() {

    cambiaSchermata(schermataNome);
    inputNome.focus();

});


// PULSANTE NO

btnNo.addEventListener("click", function() {

    cambiaSchermata(schermataSaluti);

});


// INSERIMENTO NOME

formNome.addEventListener("submit", function(event) {

    event.preventDefault();

    nomeUtente = inputNome.value.trim();

    if (nomeUtente === "") {
        inputNome.focus();
        return;
    }

    formNome.classList.add("hidden");

    messaggioBenvenuto.textContent =
        "Piacere di conoscerti, " + nomeUtente + "! Preparati a giocare!";

    messaggioBenvenuto.classList.remove("hidden");

    btnInizia.classList.remove("hidden");

});


// ENTRA NELL'AREA GIOCHI

btnInizia.addEventListener("click", function() {

    cambiaSchermata(schermataGiochi);

});


// APRI SEQUENZA COLORI

btnApriSequenza.addEventListener("click", function() {

    cambiaSchermata(schermataSequenza);

    preparaGioco();

});


// TORNA AI GIOCHI

btnTornaGiochi.addEventListener("click", function() {

    interrompiPartita();

    cambiaSchermata(schermataGiochi);

});


// TORNA ALL'INIZIO

btnTornaInizio.addEventListener("click", function() {

    nomeUtente = "";

    inputNome.value = "";

    formNome.classList.remove("hidden");
    messaggioBenvenuto.classList.add("hidden");
    btnInizia.classList.add("hidden");

    cambiaSchermata(schermataIniziale);

});


// ==================================
// GIOCO 01 - SEQUENZA COLORI
// ==================================


// COLORI DISPONIBILI

const colori = [
    { nome: "Rosso", codice: "#ef4444" },
    { nome: "Verde", codice: "#22c55e" },
    { nome: "Blu", codice: "#3b82f6" },
    { nome: "Giallo", codice: "#eab308" },
    { nome: "Viola", codice: "#a855f7" },
    { nome: "Arancione", codice: "#f97316" },
    { nome: "Azzurro", codice: "#06b6d4" },
    { nome: "Rosa", codice: "#ec4899" },
    { nome: "Lime", codice: "#84cc16" },
    { nome: "Indaco", codice: "#6366f1" },
    { nome: "Corallo", codice: "#f43f5e" },
    { nome: "Turchese", codice: "#14b8a6" }
];


// VARIABILI DEL GIOCO

let livello = 1;

let sequenza = [];

let posizioneGiocatore = 0;

let numeroColori = 3;

let partitaAttiva = false;

let partitaInCorso = false;


// ATTESA

function aspetta(ms) {

    return new Promise(function(resolve) {
        setTimeout(resolve, ms);
    });

}


// PREPARAZIONE DEL GIOCO

function preparaGioco() {

    interrompiPartita();

    livello = 1;

    numeroColori = 3;

    sequenza = [];

    posizioneGiocatore = 0;

    aggiornaStatistiche();

    creaBottoniColori();

    istruzioniHTML.textContent =
        "Premi inizia per visualizzare la sequenza.";

    btnIniziaPartita.classList.remove("hidden");
    btnRiprova.classList.add("hidden");

}


// AGGIORNAMENTO STATISTICHE

function aggiornaStatistiche() {

    livelloHTML.textContent = livello;

    lunghezzaHTML.textContent = livello + 2;

}


// CREAZIONE BOTTONI COLORATI

function creaBottoniColori() {

    grigliaColori.innerHTML = "";

    for (let i = 0; i < numeroColori; i++) {

        const bottone = document.createElement("button");

        bottone.type = "button";

        bottone.classList.add("colore");

        bottone.style.backgroundColor = colori[i].codice;

        bottone.disabled = true;

        bottone.setAttribute("aria-label", colori[i].nome);

        bottone.addEventListener("click", function() {
            controllaRisposta(i);
        });

        grigliaColori.appendChild(bottone);

    }

}


// INIZIO PARTITA

btnIniziaPartita.addEventListener("click", function() {

    if (partitaInCorso) {
        return;
    }

    livello = 1;

    avviaLivello();

});


// AVVIO LIVELLO

async function avviaLivello() {

    if (partitaInCorso) {
        return;
    }

    partitaInCorso = true;
    partitaAttiva = false;

    // Numero di colori disponibili
    numeroColori = Math.min(livello + 2, 12);

    // Lunghezza della sequenza
    const lunghezza = livello + 2;

    sequenza = [];

    posizioneGiocatore = 0;

    aggiornaStatistiche();

    creaBottoniColori();

    btnIniziaPartita.classList.add("hidden");
    btnRiprova.classList.add("hidden");

    istruzioniHTML.textContent =
        "Osserva attentamente la sequenza...";

    // Generazione sequenza casuale

    for (let i = 0; i < lunghezza; i++) {

        const coloreCasuale =
            Math.floor(Math.random() * numeroColori);

        sequenza.push(coloreCasuale);

    }

    await aspetta(800);

    // Mostra sequenza

    await mostraSequenza();

    if (!partitaInCorso) {
        return;
    }

    partitaAttiva = true;

    abilitaColori(true);

    istruzioniHTML.textContent =
        "Adesso tocca a te! Ripeti la sequenza.";

}


// MOSTRA SEQUENZA

async function mostraSequenza() {

    const bottoni = grigliaColori.children;

    for (let i = 0; i < sequenza.length; i++) {

        if (!partitaInCorso) {
            return;
        }

        const indiceColore = sequenza[i];

        bottoni[indiceColore].classList.add("acceso");

        await aspetta(550);

        bottoni[indiceColore].classList.remove("acceso");

        await aspetta(250);

    }

}


// ABILITA / DISABILITA COLORI

function abilitaColori(stato) {

    const bottoni = grigliaColori.children;

    for (let i = 0; i < bottoni.length; i++) {

        bottoni[i].disabled = !stato;

    }

}


// CONTROLLO RISPOSTA DEL GIOCATORE

async function controllaRisposta(indiceColore) {

    if (!partitaAttiva) {
        return;
    }

    partitaAttiva = false;

    const bottoni = grigliaColori.children;

    // Animazione del colore premuto

    bottoni[indiceColore].classList.add("acceso");

    await aspetta(180);

    bottoni[indiceColore].classList.remove("acceso");

    if (!partitaInCorso) {
        return;
    }

    // Controllo della risposta

    if (sequenza[posizioneGiocatore] !== indiceColore) {

        terminaPartita();

        return;

    }

    posizioneGiocatore++;

    // Sequenza completata?

    if (posizioneGiocatore === sequenza.length) {

        if (livello === 12) {

            vittoriaFinale();

            return;

        }

        istruzioniHTML.textContent =
            "Perfetto! Preparati per il livello successivo.";

        livello++;

        partitaAttiva = false;

        abilitaColori(false);

        await aspetta(1200);

        if (!partitaInCorso) {
            return;
        }

        partitaInCorso = false;

        avviaLivello();

    } else {

        partitaAttiva = true;

    }

}


// FINE PARTITA

function terminaPartita() {

    partitaAttiva = false;
    partitaInCorso = false;

    abilitaColori(false);

    istruzioniHTML.textContent =
        "Peccato, " + nomeUtente +
        "! Hai raggiunto il livello " + livello + ".";

    btnRiprova.classList.remove("hidden");

}


// VITTORIA FINALE

function vittoriaFinale() {

    partitaAttiva = false;
    partitaInCorso = false;

    abilitaColori(false);

    istruzioniHTML.textContent =
        "INCREDIBILE, " + nomeUtente +
        "! Hai completato tutti e 12 i livelli!";

    btnRiprova.classList.remove("hidden");

}


// RIPROVA

btnRiprova.addEventListener("click", function() {

    preparaGioco();

});


// INTERRUZIONE PARTITA

function interrompiPartita() {

    partitaAttiva = false;
    partitaInCorso = false;

}
