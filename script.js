
// =========================================
// GAME VARIABLES
// =========================================

let gameMode = "";

let players = [];

let playerCount = 5;

let currentPlayer = 0;

let policeIndex = -1;

let thiefIndex = -1;

let roundNumber = 0;

let totalScores = [];

let roundScores = [];


// =========================================
// CHARACTER DEFINITIONS
// =========================================

const characters = {

    King: {
        emoji: "👑",
        points: 1000
    },

    Queen: {
        emoji: "👸",
        points: 500
    },

    Minister: {
        emoji: "🎩",
        points: 300
    },

    Spy: {
        emoji: "🕵️",
        points: 250
    },

    Pawn: {
        emoji: "♟️",
        points: 200
    },

    Guard: {
        emoji: "💂",
        points: 150
    },

    Police: {
        emoji: "👮",
        points: 100
    },

    Thief: {
        emoji: "🥷",
        points: 0
    }

};


// =========================================
// GAME MODE
// =========================================

function selectGameMode(mode) {

    gameMode = mode;

    if (mode === "offline") {

        hideScreen("gameModeScreen");

        showScreen("playerCountScreen");

    } else {

        alert("Online multiplayer is coming soon!");

    }

}


function backToGameMode() {

    hideScreen("playerCountScreen");

    showScreen("gameModeScreen");

}


// =========================================
// SCREEN FUNCTIONS
// =========================================

function showScreen(id) {

    document.getElementById(id)
        .classList.remove("hidden");

}


function hideScreen(id) {

    document.getElementById(id)
        .classList.add("hidden");

}


// =========================================
// GET CHARACTERS
// =========================================

function getCharacters(count) {

    const roleSets = {

        3: [
            "King",
            "Police",
            "Thief"
        ],

        4: [
            "King",
            "Queen",
            "Police",
            "Thief"
        ],

        5: [
            "King",
            "Queen",
            "Pawn",
            "Police",
            "Thief"
        ],

        6: [
            "King",
            "Queen",
            "Minister",
            "Police",
            "Thief",
            "Pawn"
        ],

        7: [
            "King",
            "Queen",
            "Minister",
            "Pawn",
            "Police",
            "Guard",
            "Thief"
        ],

        8: [
            "King",
            "Queen",
            "Minister",
            "Spy",
            "Pawn",
            "Police",
            "Guard",
            "Thief"
        ]

    };

    return roleSets[count];

}


// =========================================
// SELECT PLAYER COUNT
// =========================================

function selectPlayerCount() {

    playerCount = parseInt(
        document.getElementById("playerCount").value
    );

    hideScreen("playerCountScreen");

    showScreen("nameScreen");

    document.getElementById("playerCountText")
        .textContent =
        `Enter names for ${playerCount} players.`;

    createNameInputs();

}


// =========================================
// CREATE NAME INPUTS
// =========================================

function createNameInputs() {

    const container =
        document.getElementById("nameInputs");

    container.innerHTML = "";

    for (let i = 0; i < playerCount; i++) {

        const input = document.createElement("input");

        input.type = "text";

        input.id = `playerName${i}`;

        input.placeholder = `Player ${i + 1} name`;

        input.className = "name-input";

        container.appendChild(input);

    }

}


// =========================================
// BACK TO PLAYER COUNT
// =========================================

function goBackToCount() {

    hideScreen("nameScreen");

    showScreen("playerCountScreen");

}


// =========================================
// SHUFFLE ARRAY
// =========================================

function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [array[i], array[j]] =
            [array[j], array[i]];

    }

    return array;

}


// =========================================
// START NEW GAME
// =========================================

function startGame() {

    players = [];

    totalScores = [];

    roundScores = [];

    roundNumber = 0;

    const roleList = getCharacters(playerCount);

    const shuffledRoles = shuffle([...roleList]);

    for (let i = 0; i < playerCount; i++) {

        const input =
            document.getElementById(`playerName${i}`);

        let name = input.value.trim();

        if (name === "") {

            name = `Player ${i + 1}`;

        }

        players.push({

            name: name,

            character: shuffledRoles[i],

            points: 0

        });

        // Initialize cumulative score

        totalScores.push(0);

        roundScores.push([]);

    }

    hideScreen("nameScreen");

    startNewRound();

}


// =========================================
// START NEW ROUND
// =========================================

function startNewRound() {

    roundNumber++;

    currentPlayer = 0;

    policeIndex = -1;

    thiefIndex = -1;

    // Reset only current round points

    players.forEach(player => {

        player.points = 0;

    });

    // Assign new characters

    const shuffledRoles = shuffle(
        [...getCharacters(playerCount)]
    );

    players.forEach((player, index) => {

        player.character = shuffledRoles[index];

    });

    // Find Police and Thief

    policeIndex = players.findIndex(
        player => player.character === "Police"
    );

    thiefIndex = players.findIndex(
        player => player.character === "Thief"
    );

    hideScreen("resultScreen");

    hideScreen("finalScreen");

    showCharacters();

}


// =========================================
// SHOW CHARACTERS
// =========================================

function showCharacters() {

    const container =
        document.getElementById("characterList");

    container.innerHTML = "";

    players.forEach(player => {

        const card = document.createElement("div");

        card.className = "character-card";

        const character = characters[player.character];

        const emoji = document.createElement("div");

        emoji.className = "character-emoji";

        emoji.textContent = character.emoji;

        const info = document.createElement("div");

        info.className = "character-info";

        const name = document.createElement("div");

        name.className = "character-name";

        name.textContent = player.name;

        const points = document.createElement("div");

        points.className = "character-points";

        points.textContent = "Role assigned";

        info.appendChild(name);

        info.appendChild(points);

        card.appendChild(emoji);

        card.appendChild(info);

        container.appendChild(card);

    });

    document.getElementById("characterScreen")
        .querySelector("h2").textContent =
        `🎭 Characters Assigned - Round ${roundNumber}`;

    hideScreen("roleScreen");

    showScreen("characterScreen");

}


// =========================================
// START ROLE REVEAL
// =========================================

function startRoleReveal() {

    hideScreen("characterScreen");

    currentPlayer = 0;

    showCurrentPlayer();

}


// =========================================
// SHOW CURRENT PLAYER
// =========================================

function showCurrentPlayer() {

    const player = players[currentPlayer];

    showScreen("roleScreen");

    document.getElementById("currentPlayer")
        .textContent = `🎮 ${player.name}`;

    document.getElementById("roleDisplay")
        .innerHTML = "";

    document.getElementById("revealButton")
        .classList.remove("hidden");

    document.getElementById("nextButton")
        .classList.add("hidden");

    document.getElementById("nextButton")
        .textContent = "Next Player";

}


// =========================================
// REVEAL ROLE
// =========================================

function revealRole() {

    const player = players[currentPlayer];

    const character = characters[player.character];

    const display =
        document.getElementById("roleDisplay");

    display.innerHTML = `

        <div class="role-card">

            <div class="role-emoji">
                ${character.emoji}
            </div>

            <div class="role-name">
                ${player.character}
            </div>

            <div class="points">
                ${character.points} points
            </div>

        </div>

    `;

    hideScreen("revealButton");

    document.getElementById("revealButton")
        .classList.add("hidden");

    document.getElementById("nextButton")
        .classList.remove("hidden");

    if (currentPlayer === players.length - 1) {

        document.getElementById("nextButton")
            .textContent = "👮 Start Police Round";

    }

}


// =========================================
// NEXT PLAYER
// =========================================

function nextPlayer() {

    if (currentPlayer < players.length - 1) {

        currentPlayer++;

        showCurrentPlayer();

    } else {

        hideScreen("roleScreen");

        startPoliceRound();

    }

}


// =========================================
// START POLICE ROUND
// =========================================

function startPoliceRound() {

    const police = players[policeIndex];

    showScreen("policeScreen");

    document.getElementById("policeMessage")
        .textContent =
        `${police.name}, identify the Thief!`;

    const container =
        document.getElementById("guessButtons");

    container.innerHTML = "";

    players.forEach((player, index) => {

        if (index === policeIndex) return;

        const button = document.createElement("button");

        button.className = "guess-button";

        button.textContent = player.name;

        button.onclick = function () {

            makeGuess(index);

        };

        container.appendChild(button);

    });

}


// =========================================
// MAKE GUESS AND CALCULATE SCORES
// =========================================

function makeGuess(guessIndex) {

    const police = players[policeIndex];

    const thief = players[thiefIndex];

    const guessedPlayer = players[guessIndex];

    const correct = guessIndex === thiefIndex;

    // Fixed character scores

    players.forEach((player, index) => {

        if (index !== policeIndex && index !== thiefIndex) {

            player.points =
                characters[player.character].points;

        }

    });

    // Police and Thief scores

    if (correct) {

        police.points = 100;

        thief.points = 0;

    } else {

        police.points = 0;

        thief.points = 100;

    }

    // UPDATE CUMULATIVE SCOREBOARD

    players.forEach((player, index) => {

        totalScores[index] += player.points;

        roundScores[index].push(player.points);

    });

    hideScreen("policeScreen");

    showResult(correct, guessedPlayer);

}


// =========================================
// SHOW RESULT
// =========================================

function showResult(correct, guessedPlayer) {

    const title =
        document.getElementById("resultTitle");

    const message =
        document.getElementById("resultMessage");

    if (correct) {

        title.textContent =
            "🎉 Police Caught the Thief!";

        message.textContent =
            `${guessedPlayer.name} was the Thief.`;

    } else {

        title.textContent =
            "😈 The Thief Escaped!";

        message.textContent =
            `${guessedPlayer.name} was not the Thief.`;

    }

    showScoreboard();

    showCumulativeScoreboard();

    showScreen("resultScreen");

}


// =========================================
// CURRENT ROUND SCOREBOARD
// =========================================

function showScoreboard() {

    const container =
        document.getElementById("scoreBoard");

    let html = `

        <div class="table-wrapper">

        <table class="score-table">

            <tr>
                <th>Player</th>
                <th>Character</th>
                <th>Points</th>
            </tr>

    `;

    players.forEach(player => {

        html += `

            <tr>

                <td>${escapeHTML(player.name)}</td>

                <td>
                    ${characters[player.character].emoji}
                    ${player.character}
                </td>

                <td>${player.points}</td>

            </tr>

        `;

    });

    html += `

        </table>

        </div>

    `;

    container.innerHTML = html;

}


// =========================================
// CUMULATIVE SCOREBOARD
// =========================================

function showCumulativeScoreboard() {

    const container =
        document.getElementById("cumulativeScoreBoard");

    let html = `

        <h3 class="total-heading">
            🏆 Overall Scoreboard
        </h3>

        <div class="table-wrapper">

        <table class="score-table">

            <tr>
                <th>Player</th>

    `;

    // Create round columns

    for (let i = 1; i <= roundNumber; i++) {

        html += `<th>Round ${i}</th>`;

    }

    html += `<th>Total</th></tr>`;

    // Sort players by total score for display

    const sortedPlayers = players.map((player, index) => {

        return {

            name: player.name,

            index: index,

            total: totalScores[index]

        };

    }).sort((a, b) => b.total - a.total);

    sortedPlayers.forEach(player => {

        const index = player.index;

        html += `

            <tr>

                <td>${escapeHTML(player.name)}</td>

        `;

        for (let i = 0; i < roundNumber; i++) {

            html += `
                <td>${roundScores[index][i] ?? 0}</td>
            `;

        }

        html += `

                <td><b>${totalScores[index]}</b></td>

            </tr>

        `;

    });

    html += `

        </table>

        </div>

    `;

    container.innerHTML = html;

}


// =========================================
// NEXT ROUND
// =========================================

function nextRound() {

    startNewRound();

}


// =========================================
// STOP GAME
// =========================================

function stopGame() {

    hideScreen("resultScreen");

    showScreen("finalScreen");

    displayFinalWinner();

}


// =========================================
// FINAL WINNER
// =========================================

function displayFinalWinner() {

    const maxScore = Math.max(...totalScores);

    const winners = players.filter(
        (player, index) => totalScores[index] === maxScore
    );

    const winnerDisplay =
        document.getElementById("winnerDisplay");

    if (winners.length === 1) {

        winnerDisplay.innerHTML = `

            <div class="winner-card">

                <div class="winner-emoji">🏆</div>

                <div class="winner-name">
                    ${escapeHTML(winners[0].name)}
                </div>

                <div class="winner-points">
                    Winner - ${maxScore} points
                </div>

            </div>

        `;

    } else {

        winnerDisplay.innerHTML = `

            <div class="winner-card">

                <div class="winner-emoji">🏆</div>

                <div class="winner-name">
                    It's a Tie!
                </div>

                <div class="winner-points">
                    ${winners.map(player =>
                        escapeHTML(player.name)
                    ).join(", ")}
                </div>

                <div class="winner-points">
                    ${maxScore} points
                </div>

            </div>

        `;

    }

    let html = `

        <div class="table-wrapper">

        <table class="score-table">

            <tr>
                <th>Player</th>
    `;

    for (let i = 1; i <= roundNumber; i++) {

        html += `<th>Round ${i}</th>`;

    }

    html += `<th>Total</th></tr>`;

    const sortedPlayers = players.map((player, index) => {

        return {

            name: player.name,

            index: index,

            total: totalScores[index]

        };

    }).sort((a, b) => b.total - a.total);

    sortedPlayers.forEach(player => {

        const index = player.index;

        html += `
            <tr>
                <td>${escapeHTML(player.name)}</td>
        `;

        for (let i = 0; i < roundNumber; i++) {

            html += `
                <td>${roundScores[index][i] ?? 0}</td>
            `;

        }

        html += `
                <td><b>${totalScores[index]}</b></td>
            </tr>
        `;

    });

    html += `
        </table>
        </div>
    `;

    document.getElementById("finalScoreBoard")
        .innerHTML = html;

}


// =========================================
// ESCAPE PLAYER NAMES
// =========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        };

        return entities[char];

    });

}


// =========================================
// NEW GAME
// =========================================

function newGame() {

    players = [];

    totalScores = [];

    roundScores = [];

    roundNumber = 0;

    currentPlayer = 0;

    policeIndex = -1;

    thiefIndex = -1;

    gameMode = "";

    // Hide all screens

    const screens = [

        "playerCountScreen",
        "nameScreen",
        "characterScreen",
        "roleScreen",
        "policeScreen",
        "resultScreen",
        "finalScreen"

    ];

    screens.forEach(id => hideScreen(id));

    showScreen("gameModeScreen");

}
