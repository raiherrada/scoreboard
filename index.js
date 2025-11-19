/* Variables para almacenar puntajes */

let homeScore = 0;
let guestScore = 0;

/* Elementos del DOM */

let homeScoreDisplay = document.getElementById("home-score")
let guestScoreDisplay = document.getElementById("guest-score")

function increaseHomeScore(points){
    homeScore += points;
    homeScoreDisplay.textContent = homeScore;
}

function increaseGuestScore(points) {
    guestScore += points;
    guestScoreDisplay.textContent = guestScore;
}

function resetScoreboard(){
    homeScore = 0;
    guestScore = 0;
    homeScoreDisplay.textContent = homeScore;
    guestScoreDisplay.textContent = guestScore;
}