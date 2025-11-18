countHome = 0
countGuest = 0
let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")

function btnHomeOne(){
    countHome += 1
    homeEl.textContent = countHome
}

function btnHomeTwo(){
    countHome += 2
    homeEl.textContent = countHome
}

function btnHomeThree(){
    countHome += 3
    homeEl.textContent = countHome
}

function btnGuestOne(){
    countGuest += 1
    guestEl.textContent = countGuest
}

function btnGuestTwo(){
    countGuest += 2
    guestEl.textContent = countGuest
}

function btnGuestThree(){
    countGuest += 3
    guestEl.textContent = countGuest
}

function resetGame(){
    countGuest = 0
    countHome = 0
    guestEl.textContent = 0
    homeEl.textContent = 0
}