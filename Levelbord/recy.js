const chatvenster = document.getElementById("recyChat");
const recyKnop = document.getElementById("recyKnop");
const recyTekst = document.getElementById("recyTekst");

// Begin van het gesprek
function toonBegin() {
    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> Hoi Eco-held! 🌱</p>
        <p>Waar wil je meer over weten?</p>

        <button onclick="toonEcoSortVragen()">♻️ EcoSort</button>
        <button onclick="toonWaterVragen()">💧 Water Missie</button>
        <button onclick="toonEnergieVragen()">⚡ Energie Held</button>
        <button onclick="toonGroeneStadVragen()">🌳 Groene Stad</button>
        <button onclick="toonOceaanVragen()">🐠 Red de oceaan</button>
    `;
}

// EcoSort
function toonEcoSortVragen() {
    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> Welkom bij EcoSort! ♻️</p>
        <p>Waar wil je meer over weten?</p>

        <button onclick="stelVraag('recyclen')">Wat is recyclen?</button>
        <button onclick="stelVraag('afval')">Waarom moeten we afval scheiden?</button>
        <button onclick="stelVraag('pmd')">Wat hoort bij PMD?</button>
        <button onclick="stelVraag('gft')">Wat hoort bij GFT?</button>
        <button onclick="stelVraag('glas')">Wat hoort bij glas?</button>
        <button onclick="stelVraag('papier')">Wat hoort bij papier en karton?</button>

        <button onclick="toonBegin()">⬅️ Terug naar onderwerpen</button>
    `;
}

function stelVraag(vraag) {
    const antwoorden = {
        recyclen: "Recyclen betekent dat we afval opnieuw gebruiken!",
        afval: "Door afval te scheiden kunnen materialen opnieuw gebruikt worden.",
        pmd: "PMD staat voor plastic verpakkingen, metalen verpakkingen en drankkartons!",
        gft: "GFT staat voor groente-, fruit- en tuinafval. Denk aan fruitschillen en bladeren!",
        glas: "Glazen flessen en potten horen in de glasbak!",
        papier: "Schoon en droog papier en karton kunnen bij het oud papier!"
    };

    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> ${antwoorden[vraag]}</p>
        <p>Wat wil je doen?</p>

        <button onclick="toonEcoSortVragen()">⬅️ Andere vraag kiezen</button>
        <button onclick="toonBegin()">🏠 Terug naar onderwerpen</button>
        <button onclick="beeindigGesprek()">👋 Gesprek beëindigen</button>
    `;
}

// Water Missie
function toonWaterVragen() {
    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> Welkom bij Water Missie! 💧</p>
        <p>Waar wil je meer over weten?</p>

        <button onclick="stelWaterVraag('schoon')">Waarom is schoon water belangrijk?</button>
        <button onclick="stelWaterVraag('besparen')">Hoe kan ik water besparen?</button>
        <button onclick="stelWaterVraag('vervuiling')">Hoe ontstaat watervervuiling?</button>
        <button onclick="stelWaterVraag('leidingen')">Hoe komt schoon water bij onze huizen?</button>
        <button onclick="stelWaterVraag('lekken')">Waarom moeten lekkende waterleidingen gerepareerd worden?</button>
        <button onclick="stelWaterVraag('drinkwater')">Waar komt ons drinkwater vandaan?</button>

        <button onclick="toonBegin()">⬅️ Terug naar onderwerpen</button>
    `;
}

function stelWaterVraag(vraag) {
    const antwoorden = {
        schoon: "Schoon water is belangrijk voor mensen, dieren en planten!",
        besparen: "Draai bijvoorbeeld de kraan dicht tijdens het tandenpoetsen!",
        vervuiling: "Water kan vervuild raken door afval en schadelijke stoffen.",
        leidingen: "Schoon drinkwater stroomt via waterleidingen naar onze huizen!",
        lekken: "Anders gaat er veel schoon water verloren. Dat is zonde!",
        drinkwater: "Drinkwater wordt gemaakt van grondwater of oppervlaktewater dat eerst goed wordt schoongemaakt!"
    };

    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> ${antwoorden[vraag]}</p>
        <p>Wat wil je doen?</p>

        <button onclick="toonWaterVragen()">⬅️ Andere vraag kiezen</button>
        <button onclick="toonBegin()">🏠 Terug naar onderwerpen</button>
        <button onclick="beeindigGesprek()">👋 Gesprek beëindigen</button>
    `;
}

// Energie Held
function toonEnergieVragen() {
    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> Welkom bij Energie Held! ⚡</p>
        <p>Waar wil je meer over weten?</p>

        <button onclick="stelEnergieVraag('duurzaam')">Wat is duurzame energie?</button>
        <button onclick="stelEnergieVraag('besparen')">Hoe kan ik thuis energie besparen?</button>
        <button onclick="stelEnergieVraag('zonneenergie')">Wat is zonne-energie?</button>
        <button onclick="stelEnergieVraag('waarom')">Waarom moeten we energie besparen?</button>
        <button onclick="stelEnergieVraag('wind')">Wat is windenergie?</button>
        <button onclick="stelEnergieVraag('fossiel')">Waarom zijn fossiele brandstoffen slecht voor het milieu?</button>

        <button onclick="toonBegin()">⬅️ Terug naar onderwerpen</button>
    `;
}

function stelEnergieVraag(vraag) {
    const antwoorden = {
        duurzaam: "Duurzame energie komt uit bronnen die steeds opnieuw beschikbaar zijn, zoals zon en wind!",
        besparen: "Zet bijvoorbeeld lampen uit als je een kamer verlaat!",
        zonneenergie: "Zonnepanelen zetten energie van zonlicht om in elektriciteit!",
        waarom: "Door energie te besparen gebruiken we minder energie en helpen we het milieu!",
        wind: "Windmolens gebruiken de kracht van de wind om elektriciteit te maken!",
        fossiel: "Bij het verbranden van fossiele brandstoffen komt CO₂ vrij. Daardoor wordt de aarde warmer!"
    };

    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> ${antwoorden[vraag]}</p>
        <p>Wat wil je doen?</p>

        <button onclick="toonEnergieVragen()">⬅️ Andere vraag kiezen</button>
        <button onclick="toonBegin()">🏠 Terug naar onderwerpen</button>
        <button onclick="beeindigGesprek()">👋 Gesprek beëindigen</button>
    `;
}

// Groene Stad
function toonGroeneStadVragen() {
    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> Welkom bij Groene Stad! 🌳</p>
        <p>Waar wil je meer over weten?</p>

        <button onclick="stelGroeneStadVraag('fietsen')">Waarom is fietsen beter voor het milieu?</button>
        <button onclick="stelGroeneStadVraag('bus')">Waarom is de bus nemen beter dan de auto?</button>
        <button onclick="stelGroeneStadVraag('trein')">Waarom is reizen met de trein duurzaam?</button>
        <button onclick="stelGroeneStadVraag('co2')">Wat is CO₂?</button>
        <button onclick="stelGroeneStadVraag('lucht')">Waarom is schone lucht belangrijk?</button>
        <button onclick="stelGroeneStadVraag('reizen')">Hoe kan ik zelf duurzamer reizen?</button>

        <button onclick="toonBegin()">⬅️ Terug naar onderwerpen</button>
    `;
}

function stelGroeneStadVraag(vraag) {
    const antwoorden = {
        fietsen: "Fietsen stoot geen CO₂ uit en helpt om de lucht schoon te houden!",
        bus: "In een bus kunnen veel mensen tegelijk reizen. Zo zijn er minder auto's op de weg!",
        trein: "Met de trein kunnen veel mensen tegelijk reizen. Dat zorgt voor minder auto's op de weg!",
        co2: "CO₂ is een gas in de lucht. Te veel CO₂ zorgt ervoor dat de aarde warmer wordt!",
        lucht: "Schone lucht is belangrijk voor mensen, dieren en planten!",
        reizen: "Je kunt bijvoorbeeld lopen, fietsen, de bus nemen of met de trein reizen!"
    };

    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> ${antwoorden[vraag]}</p>
        <p>Wat wil je doen?</p>

        <button onclick="toonGroeneStadVragen()">⬅️ Andere vraag kiezen</button>
        <button onclick="toonBegin()">🏠 Terug naar onderwerpen</button>
        <button onclick="beeindigGesprek()">👋 Gesprek beëindigen</button>
    `;
}

// Red de oceaan
function toonOceaanVragen() {
    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> Welkom bij Red de oceaan! 🐠</p>
        <p>Waar wil je meer over weten?</p>

        <button onclick="stelOceaanVraag('afval')">Hoe komt afval in de oceaan?</button>
        <button onclick="stelOceaanVraag('plastic')">Waarom is plastic gevaarlijk voor zeedieren?</button>
        <button onclick="stelOceaanVraag('koraal')">Waarom zijn koraalriffen belangrijk?</button>
        <button onclick="stelOceaanVraag('vissen')">Waarom hebben vissen schoon water nodig?</button>
        <button onclick="stelOceaanVraag('helpen')">Hoe kun je helpen om de oceaan schoon te houden?</button>
        <button onclick="stelOceaanVraag('belangrijk')">Waarom is de oceaan belangrijk voor de aarde?</button>

        <button onclick="toonBegin()">⬅️ Terug naar onderwerpen</button>
    `;
}

function stelOceaanVraag(vraag) {
    const antwoorden = {
        afval: "Afval kan via rivieren, stranden en de wind in de oceaan belanden!",
        plastic: "Zeedieren kunnen plastic inslikken of erin verstrikt raken. Dat kan ze ziek maken of verwonden!",
        koraal: "Koraalriffen zijn een thuis voor veel zeedieren en bieden ze bescherming!",
        vissen: "Vissen hebben schoon water nodig om gezond te blijven en goed te kunnen leven!",
        helpen: "Gooi afval in de prullenbak, gebruik minder plastic en help mee met afval opruimen!",
        belangrijk: "De oceaan is het thuis van veel dieren en helpt het klimaat in balans te houden!"
    };

    chatvenster.innerHTML = `
        <p><strong>Recy:</strong> ${antwoorden[vraag]}</p>
        <p>Wat wil je doen?</p>

        <button onclick="toonOceaanVragen()">⬅️ Andere vraag kiezen</button>
        <button onclick="toonBegin()">🏠 Terug naar onderwerpen</button>
        <button onclick="beeindigGesprek()">👋 Gesprek beëindigen</button>
    `;
}

// Gesprek beëindigen
function beeindigGesprek() {
    chatvenster.innerHTML = `
        <h3>👋 Tot ziens, Eco-held!</h3>
        <p>Bedankt voor het spelen met Recy. Tot de volgende keer! 🌱</p>
        <button onclick="toonBegin()">🌱 Opnieuw beginnen</button>
    `;
}

// Chat openen
function openRecyChat() {
    chatvenster.style.display = "block";
    recyTekst.style.display = "none";
    toonBegin();
}

// Chat sluiten
function sluitRecyChat() {
    chatvenster.style.display = "none";
    recyTekst.style.display = "block";
}

// Klik op Recy
recyKnop.addEventListener("click", function() {
    if (chatvenster.style.display === "block") {
        sluitRecyChat();
    } else {
        openRecyChat();
    }
});

// Sluiten met Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        sluitRecyChat();
    }
});


// Sluiten door buiten de chat te klikken
document.addEventListener("click", function(event) {
    if (
        chatvenster.style.display === "block" &&
        !chatvenster.contains(event.target) &&
        !recyKnop.contains(event.target)
    ) {
        sluitRecyChat();
    }
}, true);
