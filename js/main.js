
/*****************************************************************************
 * Game levels
 *****************************************************************************/
const defaultChallengeSet = [
    {info: "INFO: [R04|3-5 M0|000 S---R B----] [O08 F07 T000001 D1.0|1|1111111111111111] >4x4.2411.4121.46300c91.3311"},
    {info: "INFO: [R03|4-6 M1|010 SH--- B----] [O11 F08 T000001 D1.1|2|1111111111112111] >4x4.4322.1-34.08602388.533"},
    {info: "INFO: [R01|4-4 M2|011 SHVDR BHVDR] [O08 F08 T000001 D1.2|2|2222111111111111] >4x4.1223.132-.04982610.-4"},
    {info: "INFO: [R04|3-3 M4|211 S---R BHVDR] [O09 F08 T000001 D1.3|2|2221111111111212] >4x4.-21-.-213.46982691.32-22"},

    {info: "INFO: [R04|4-4 M4|220 SHVDR B----] [O07 F07 T000001 D2.3|3|3333333333111112] >4x4.3--3.3--1.08641920.3112"},
    {info: "INFO: [R03|3-4 M4|202 SHVDR B--DR] [O10 F09 T000001 D1.9|3|3333331111221111] >4x4.2--2.3133.0c9c3630.1-2-1"},
    {info: "INFO: [R02|3-3 M2|011 S--DR B--DR] [O05 F09 T000001 D1.5|3|3331113111111111] >4x4.1112.31-1.08941620.1-1"},
    {info: "INFO: [R02|4-4 M4|022 S---R B---R] [O06 F08 T000001 D2.2|4|3333444411111111] >4x4.1311.-22-.06b41e90.-1-2"},

    {info: "INFO: [R04|5-6 M3|102 S---R B---R] [O12 F15 T000001 D1.8|3|333311113333333311111222111111111111] >6x6.1-3422.222222.40836035c35c09c201.42-41-"},
    {info: "INFO: [R04|4-5 M5|014 SHVDR B--DR] [O16 F14 T000001 D2.0|4|333333333111122111111444441111111111] >6x6.122335.2311-5.064998666999266190.-32-4-2-"},
    {info: "INFO: [R01|6-6 M4|031 SH--- BH---] [O09 F10 T000001 D1.8|4|444444444411111111111111111111111111] >6x6.111132.-31--5.00000000004009c908.-4"},
    {info: "INFO: [R05|4-4 M5|104 S---R B---R] [O24 F14 T000001 D2.3|5|555555223333111113333111333111111111] >6x6.554-13.444444.2207796996696dd088.-3-332-2-"},

    {info: "INFO: [R01|4-4 M2|011 SHVDR BHVDR] [O38 F16 T000001 D1.2|3|3333333311111111111111111111111111111111111111111111111111111111] >8x8.23176775.-4547425.00000000004009800260010000000000.-1"},
    {info: "INFO: [R12|3-5 Ma|217 S--DR B--DR] [O34 F22 T000001 D1.5|3|3333333333331111112111111111112111111112222111111111121111111112] >8x8.6-2-4246.14722-76.06489d7469dbb9e82b6ee7691d762190.1-3-1222--1-11-421-"},
    {info: "INFO: [R12|3-6 M6|042 S---R B---R] [O30 F22 T000001 D2.2|4|3333444444444444411122222333112221111111222221111333333111112211] >8x8.23433366.--3-33-3.02c44c991779d2d417876dd466311380.42-12112231-21"},
    {info: "INFO: [R06|4-5 M6|051 S---R B---R] [O11 F16 T000001 D2.5|4|4444444444444444444333333331111111111111111344444441112111111121] >8x8.12111131.-2--5-3-.404032304cc798982626d3310c8c0101.-111222"},

    {info: "INFO: [R07|3-6 M5|032 S---- B----] [O27 F20 T000013 D2.3|9|3333333229191111114444933333333333111133331111111111112111111211] >8x8.14445423.6--16-36.000044446375ca58239a39d939013000.-2222-222"},
    {info: "INFO: [R08|3-6 Md|418 SHVDR BHVDR] [O36 F16 T000051 D3.5|9|3333333311111122233333333111199999919192299119999911111111222111] >8x8.-3-2--74.54677-21.0a2c9c8c56b436714d9c1e95323638a0.-3-2-11--2245---"},
    {info: "INFO: [R04|6-6 M3|021 S---R B---R] [O18 F17 T081260 D4.2|9|9333339911999111111991999999199999391991111991111111211111111111] >8x8.53111142.-2-32353.4206c360081060096009042009c39081.-2222"},
    {info: "INFO: [R02|4-5 M3|021 S---- B----] [O17 F16 T007027 D5.6|9|9999991199999911991111192999919999919111999911999991993311111111] >8x8.22323113.21--1147.0a002c000c8401210003000800020001.-33"},

    {info: "INFO: [R08|2-5 M4|301 S---- BH---] [O19 F21 T000246 D3.6|9|9292991129229291111111111111119999999999944333111111112211111111] >8x8.46--32-3.42212224.2224b8ec390c900c1000000430063020.11-111222"},
    {info: "INFO: [R09|2-7 M4|211 S---- B----] [O22 F21 T001157 D4.3|9|3333244444444992992993391999991199991222919111911191911111111112] >8x8.-233311-.53224-21.080c940832b2ca8c65a2678832723188.2231-31321"},
    {info: "INFO: [R07|2-8 M4|301 S---- BH---] [O20 F19 T001327 D5.3|9|9999999299999991929999919999999994939111991111121111111111112111] >8x8.-32-5-16.15212414.022808e4490d10053006742066332031.2-331213"},
    {info: "INFO: [R08|2-7 M4|211 S---- BH---] [O28 F18 T000868 D5.5|9|3392292233322991929999991199999919999991999999119911991911111111] >8x8.2-642-74.-4321624.4620d8c4490e70202003800c54041891.212-21323"},
];


/*****************************************************************************
 * Parse URL options
 *****************************************************************************/
/* Board part like 4x4.3311.3122.46982691.23111, size.cols.rows.walls.rooms */
function challengeValid(info) {
    const infoSplit = info.split(/[>$#]/);
    const boardInfo = infoSplit[infoSplit.length - 1].trim();
    const match     = boardInfo.match(/^([0-9]+)x([0-9]+)\.([0-9-]+)\.([0-9-]+)\.([0-9a-fA-F]+)\.([0-9-]*)$/);

    if (match == null) {
        return false;
    }

    /* One hint per col and row, one wall digit per checkered cell */
    const width  = Number(match[1]);
    const height = Number(match[2]);
    if (width < 1 || height < 1) {
        return false;
    }
    return match[3].length == width &&
           match[4].length == height &&
           match[5].length == Math.ceil(width * height / 2);
}

/* Year from "advent-YYYY" set name, undefined if not advent */
function adventYearGet(setOption) {
    if (setOption == null) {
        return undefined;
    }

    const match = setOption.match(/^advent-(\d{4})$/);
    if (match == null) {
        return undefined;
    }
    return parseInt(match[1]);
}

/* Advent doors open by date: 1 Dec opens one, 10 Dec opens ten */
function adventOpenCount(year, count) {
    /* Test day from ?day=N, acts as N December */
    if (options.testDay != undefined) {
        return Math.min(options.testDay, count);
    }

    const now = new Date();

    if (now.getFullYear() > year) {
        return count;
    }
    if (now.getFullYear() < year || now.getMonth() < 11) {
        return 0;
    }
    return Math.min(now.getDate(), count);
}

/* Level not open yet, shown blurred */
function levelLocked(level) {
    return level >= playableCount();
}

/* Count of challenges that can be played now */
function playableCount() {
    if (options.playable == undefined) {
        return options.challenges.length;
    }
    return options.playable;
}

/* Advent title, small "ADVENT YYYY" line under name */
function adventTitleSet(year) {
    const line = document.createElement("div");

    line.id          = "game-title-advent";
    line.textContent = "ADVENT " + year;
    document.getElementById("game-title").appendChild(line);
    document.title = "DOTTIUM ADVENT " + year;
}

/* Read date again, advent doors may have opened */
function playableRefresh() {
    if (options.adventYear == undefined) {
        return;
    }
    options.playable = adventOpenCount(options.adventYear, options.challenges.length);
}


/* Game over text, advent ends with Christmas wish */
function gameOverTextGet() {
    if (options.manual) {
        return options.solvedText;
    }
    if (options.adventYear != undefined) {
        return options.christmasText;
    }
    return options.gameOverText;
}

/* Small line under game over, solved count */
function gameOverLineGet() {
    const count = options.challenges.length;

    if (options.manual) {
        return "";
    }
    if (options.adventYear != undefined) {
        return options.christmasLine.replace("{count}", count);
    }
    return options.gameOverLine.replace("{count}", count);
}


/* English day with ending: 1st, 2nd, 3rd, 4th, 21st */
function dayOrdinal(day) {
    if (day % 10 == 1 && day != 11) {
        return day + "st";
    }
    if (day % 10 == 2 && day != 12) {
        return day + "nd";
    }
    if (day % 10 == 3 && day != 13) {
        return day + "rd";
    }
    return day + "th";
}

/* Wait text with next open day */
function waitTextGet() {
    const day = playableCount() + 1;
    let dayText = String(day);

    if (options.language == "EN") {
        dayText = dayOrdinal(day);
    }
    return options.waitText.replace("{day}", dayText);
}

function parseOptions() {
    /* Replace special characters in url */
    let newUrl = window.location.href;
    newUrl = newUrl.replace("%3E", '>'); /* Replace "%3E" -> '>' */

    /* Create URL */
    const url = new URL(newUrl);

    /* Set option, short "s" or long "set", before level so storage key is right */
    /* Test day option "day", playtest advent before December */
    const dayOption = parseInt(url.searchParams.get("day"));
    if (dayOption >= 0) {
        options.testDay = dayOption;
    }

    let setOption = url.searchParams.get("s");
    if (setOption == null) {
        setOption = url.searchParams.get("set");
    }
    if (setOption == "debug") {
        options.debug      = true;
        options.challenges = debugChallengeSet;
        globals.storage    = globals.storage + "-debug";
    } else if (adventYearGet(setOption) != undefined && typeof adventChallengeSet != "undefined") {
        /* Set file adventYYYY_set.js loaded */
        options.challenges = adventChallengeSet;
        options.adventYear = adventYearGet(setOption);
        options.playable   = adventOpenCount(options.adventYear, options.challenges.length);
        globals.storage    = globals.storage + "-" + setOption;
    }

    /* Level option, short "l" or long "level" */
    let levelOption = url.searchParams.get("l");
    if (levelOption == null) {
        levelOption = url.searchParams.get("level");
    }

    /* Read from storage, ?l= link keeps reached level */
    let saved = null;
    try {
        saved = JSON.parse(localStorage.getItem(globals.storage));
    } catch (error) {
        saved = null; /* Bad or blocked storage */
    }
    options.reached = savedReachedGet(saved);

    if (levelOption == null) {
        if (typeof saved == "number") {
            options.level = saved; /* Old save, level only */
        } else if (saved != null) {
            options.level = saved.level;
            options.saved = saved;
        }
    } else {
        options.level = Number(levelOption - 1);
    }

    /* Challenge option, short "c" or long "challenge" */
    let challengeOption = url.searchParams.getAll("c");
    if (challengeOption.length == 0) {
        challengeOption = url.searchParams.getAll("challenge");
    }
    /* Keep only valid challenges */
    const manualChallenges = [];
    for (let index = 0; index < challengeOption.length; index++) {
        if (challengeValid(challengeOption[index])) {
            manualChallenges.push({info: challengeOption[index]});
        }
    }

    /* Set manual challenges to be played, all bad keeps default set */
    if (manualChallenges.length > 0) {
        options.challenges = manualChallenges;
        globals.storage = globals.storage + "-manual";
        options.adventYear = undefined; /* Manual challenges have no date lock */
        options.playable   = undefined;
        options.manual  = true;
        options.level   = 0;
    }

    if (options.adventYear != undefined) {
        adventTitleSet(options.adventYear);
    }

    /* Share real sets and manual puzzles, not debug */
    if (options.debug) {
        elements.buttonShare.style.display = "none";
    }

    const languageOption = url.searchParams.get("language");
    if (languageOption != null) {
        /* ISO 639-1 codes, same rule texts as package PDF */
        switch (languageOption) {
            case "DE":
                options.language = languageOption;
                elements.instructions.innerHTML = "Setze Punkte so in das Gitter, dass jede Zeile, jede Spalte und jedes Gebiet genau so viele Punkte enthält, wie die zugehörige Zahl angibt. Ohne Zahl sind beliebig viele Punkte erlaubt, auch keine. Es gibt nur eine Lösung.";
                options.gameOverText            = "🏆 Alles gelöst! 🏆";
                options.gameOverLine            = "Du hast alle {count} Rätsel gelöst.";
                options.solvedText              = "⭐ Gelöst! ⭐";
                options.waitText                = "Ein neues Rätsel öffnet sich\nam {day}. Dezember!";
                options.christmasText           = "🎄 Frohe Weihnachten! 🎄";
                options.christmasLine           = "Alle {count} Tage gelöst.";
                break;
            case "FR":
                options.language = languageOption;
                elements.instructions.innerHTML = "Placez des points dans la grille de sorte que chaque ligne, chaque colonne et chaque région contienne exactement autant de points que son nombre l'indique. Sans nombre, la quantité de points est libre, zéro compris. Il n'y a qu'une seule solution.";
                options.gameOverText            = "🏆 Tout est résolu ! 🏆";
                options.gameOverLine            = "Vous avez résolu les {count} énigmes.";
                options.solvedText              = "⭐ Résolu ! ⭐";
                options.waitText                = "Un nouveau défi s'ouvre\nle {day} décembre !";
                options.christmasText           = "🎄 Joyeux Noël ! 🎄";
                options.christmasLine           = "Les {count} jours sont résolus.";
                break;
            case "ES":
                options.language = languageOption;
                elements.instructions.innerHTML = "Coloca puntos en la cuadrícula de modo que cada fila, columna y región contenga exactamente tantos puntos como indica su número. Si no hay número, puede haber cualquier cantidad de puntos, incluso ninguno. Solo hay una solución.";
                options.gameOverText            = "🏆 ¡Todo resuelto! 🏆";
                options.gameOverLine            = "Has resuelto los {count} puzles.";
                options.solvedText              = "⭐ ¡Resuelto! ⭐";
                options.waitText                = "¡Un nuevo reto se abre\nel {day} de diciembre!";
                options.christmasText           = "🎄 ¡Feliz Navidad! 🎄";
                options.christmasLine           = "Has resuelto los {count} días.";
                break;
            case "IT":
                options.language = languageOption;
                elements.instructions.innerHTML = "Inserisci dei punti nella griglia in modo che ogni riga, colonna e regione contenga esattamente tanti punti quanti ne indica il suo numero. Se non c'è un numero, puoi inserire quanti punti vuoi, anche nessuno. C'è una sola soluzione.";
                options.gameOverText            = "🏆 Tutto risolto! 🏆";
                options.gameOverLine            = "Hai risolto tutti i {count} puzzle.";
                options.solvedText              = "⭐ Risolto! ⭐";
                options.waitText                = "Una nuova sfida si apre\nil {day} dicembre!";
                options.christmasText           = "🎄 Buon Natale! 🎄";
                options.christmasLine           = "Tutti i {count} giorni risolti.";
                break;
            case "SV":
                options.language = languageOption;
                elements.instructions.innerHTML = "Placera prickar i rutnätet så att varje rad, kolumn och område innehåller exakt så många prickar som dess siffra anger. Saknas siffra kan det finnas hur många prickar som helst, eller inga alls. Det finns bara en lösning.";
                options.gameOverText            = "🏆 Allt löst! 🏆";
                options.gameOverLine            = "Du löste alla {count} pussel.";
                options.solvedText              = "⭐ Löst! ⭐";
                options.waitText                = "En ny utmaning öppnas\nden {day} december!";
                options.christmasText           = "🎄 God jul! 🎄";
                options.christmasLine           = "Alla {count} dagar lösta.";
                break;
            case "FI":
                options.language = languageOption;
                elements.instructions.innerHTML = "Sijoita ruudukkoon pisteitä niin, että jokaisella rivillä, sarakkeella ja alueella on täsmälleen niin monta pistettä kuin sen numero kertoo. Jos numeroa ei ole, pisteitä voi olla kuinka monta tahansa tai ei yhtään. Ratkaisuja on vain yksi.";
                options.gameOverText            = "🏆 Kaikki ratkaistu! 🏆";
                options.gameOverLine            = "Ratkaisit kaikki {count} tehtävää.";
                options.solvedText              = "⭐ Ratkaistu! ⭐";
                options.waitText                = "Uusi tehtävä aukeaa\n{day}. joulukuuta!";
                options.christmasText           = "🎄 Hyvää joulua! 🎄";
                options.christmasLine           = "Kaikki {count} päivää ratkaistu.";
                break;
        }
        /* Page language for screen readers and translators */
        if (options.language != "EN") {
            document.documentElement.lang = options.language.toLowerCase();
        }
    }
}


/*****************************************************************************
 * Modal window handling (game over and about)
 *****************************************************************************/
/* Tap that closed modal, its click is not used */
let modalDropClick = false;

function modalVisible() {
    return elements.modal.style.visibility == "visible";
}

/* Show modal in middle of board, empty text hides second line */
function modalShow(title, text, fadeIn) {
    elements.modalTitle.textContent = title;
    elements.modal.classList.remove("modal-small"); /* Normal size, wait text sets it */
    elements.modalText.textContent  = text;
    elements.modal.style.visibility = "visible";

    uiButtonsRedraw(globals.game); /* Gray out buttons */

    /* Fade in, or show at once */
    elements.modal.style.animation = "none";
    if (fadeIn) {
        elements.modal.offsetHeight; /* trigger reflow */
        elements.modal.style.animation = "image-appear 0.6s ease-in 0.2s 1 normal both";
    }
}

/* Advent wait text, smaller so two lines fit */
function modalWaitShow(fadeIn) {
    modalShow(waitTextGet(), "", fadeIn);
    elements.modal.classList.add("modal-small");
}

/* Hide modal, keep board and history, enable buttons again */
function modalHide() {
    /* Locked day, open it if date has come */
    if (levelLocked(globals.game.level)) {
        playableRefresh();
        /* Closed calendar, modal stays */
        if (playableCount() == 0) {
            modalWaitShow(false); /* Back from About */
            return;
        }
        /* Door opened, start it unblurred */
        if (!levelLocked(globals.game.level)) {
            gameStart(globals.game.level);
        }
    }

    elements.modal.style.visibility = "hidden";
    window.getSelection().removeAllRanges(); /* iOS keeps share text selection */

    uiButtonsRedraw(globals.game);
}

/* Tap anywhere closes modal, tap does nothing else */
function modalPointerDown(event) {
    if (!modalVisible()) {
        modalDropClick = false; /* New tap, its click is used */
        return;
    }

    /* Closed calendar, About still works */
    if (playableCount() == 0 && elements.buttonAbout.contains(event.target)) {
        modalDropClick = false;
        return;
    }

    /* Share works over modal, like after solve */
    if (elements.buttonShare.contains(event.target)) {
        modalDropClick = false;
        return;
    }

    /* Tap in share text box selects, does not close */
    if (event.target.closest(".share-text")) {
        modalDropClick = false;
        return;
    }

    event.preventDefault();
    event.stopPropagation(); /* Keep tap off the board */

    modalHide();
    modalDropClick = true;
}

/* Drop click of closing tap, so buttons do not act */
function modalClick(event) {
    if (modalDropClick) {
        modalDropClick = false;
        event.preventDefault();
        event.stopPropagation();
    }
}

/* Capture, so modal sees taps before board and buttons */
document.addEventListener("pointerdown", modalPointerDown, true);
document.addEventListener("click",       modalClick,       true);


/*****************************************************************************
 * Game save and restore
 *****************************************************************************/
/* Furthest level > may go to, old save has none, its level is it */
function savedReachedGet(saved) {
    if (typeof saved == "number" && Number.isInteger(saved)) {
        return saved; /* Old save, level only */
    }
    if (saved == null || typeof saved != "object") {
        return 0;
    }
    if (Number.isInteger(saved.reached)) {
        return saved.reached;
    }
    if (Number.isInteger(saved.level)) {
        return saved.level;
    }
    return 0;
}

/* Save level, challenge, move history and reached level */
function gameSave() {
    const game = globals.game;
    const saved = {
        level:     game.level,
        challenge: options.challenges[game.level].info,
        moves:     game.moves,
        reached:   options.reached
    };
    const text = JSON.stringify(saved);

    /* Copy in memory, peek back to this level replays it */
    options.saved = JSON.parse(text);

    try {
        localStorage.setItem(globals.storage, text);
    } catch (error) {
        /* Storage blocked, skip save */
    }
}

/* Replay saved moves if save is for this challenge, true if done */
function gameRestore() {
    const game  = globals.game;
    const saved = options.saved;

    /* No save, or save for other challenge */
    if (saved == undefined ||
        saved.level != game.level ||
        saved.challenge != options.challenges[game.level].info ||
        !Array.isArray(saved.moves)) {
        return false;
    }

    /* Replay in order, rebuilds board, counts and undo history */
    for (let index = 0; index < saved.moves.length; index++) {
        const move = saved.moves[index];

        /* Skip broken move, getItem needs whole numbers */
        if (move == null || !Number.isInteger(move.x) || !Number.isInteger(move.y)) {
            continue;
        }

        game.paintMove(move.x, move.y, move.newItem, move.linked);
    }

    uiRedraw();
    return true;
}


/*****************************************************************************
 * Game initialization
 *****************************************************************************/
/* Peek keeps old save, first move in level saves over it */
function gameStart(level, peek) {
    /* Check level value */
    if (level == undefined || isNaN(level) || level < 0) {
        level = 0;
    }
    if (level >= options.challenges.length) {
        level = options.challenges.length - 1;
    }
    /* Not open yet, go to last open one, or next locked one if last is solved */
    let lastLevel = playableCount() - 1;
    if (options.reached >= playableCount()) {
        lastLevel = playableCount();
    }
    if (level > lastLevel) {
        level = lastLevel;
    }

    /* Started level counts as reached, like ?l= link */
    if (level > options.reached) {
        options.reached = level;
    }

    /* Initialize game */
    globals.game.init(level, options.challenges[level].info);

    /* Save game point, not when peeking */
    if (!peek) {
        gameSave();
    }

    /* Debug text, INFO without board part after > */
    if (options.debug) {
        elements.debug.textContent = options.challenges[level].info.split(/[>$#]/)[0].trim();
    }

    /* Setup board */
    uiBoardSetup(globals.game.board);

    /* Blur board if day is not open yet */
    elements.board.classList.toggle("board-locked", levelLocked(level));
}



function gameBoot() {
    options.challenges = defaultChallengeSet;
    globals.storage = "dottium/game-level";

    /* Parse options */
    parseOptions();

    /* Start game */
    globals.game = new Game();
    gameStart(options.level, true);

    /* Put back saved board, else save new start */
    if (!gameRestore()) {
        gameSave();
    }

    /* Show window */
    elements.screen.style.visibility = "visible";

    /* Day not open yet, show date and block play */
    if (levelLocked(globals.game.level)) {
        modalWaitShow(false);
    }
}



/* Extra set file for ?s=, or undefined for default set */
function setFileWanted() {
    const url = new URL(window.location.href);

    let setOption = url.searchParams.get("s");
    if (setOption == null) {
        setOption = url.searchParams.get("set");
    }
    if (setOption == "debug") {
        return "js/debug_set.js";
    }
    const adventYear = adventYearGet(setOption);
    if (adventYear != undefined) {
        return "js/advent" + adventYear + "_set.js";
    }
    return undefined;
}



window.onload = function () {
    const setFile = setFileWanted();

    if (setFile == undefined) {
        gameBoot();
        return;
    }

    const script = document.createElement("script");
    script.src     = setFile;
    script.onload  = gameBoot;
    script.onerror = gameBoot; /* No set file, play default set */
    document.head.appendChild(script);
}



