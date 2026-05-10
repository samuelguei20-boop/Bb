script.js

// POPUP

const popup =
document.getElementById("popup");

function showPopup(message){

popup.innerText = message;

popup.classList.add("show");

setTimeout(() => {

popup.classList.remove("show");

},2000);

}

/* ========================= */
/* MODE SOMBRE / CLAIR */
/* ========================= */

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

document.body.classList.toggle(
"light"
);

if(
document.body.classList.contains(
"light"
)
){

themeBtn.innerHTML =
'<i class="fa-solid fa-sun"></i>';

}else{

themeBtn.innerHTML =
'<i class="fa-solid fa-moon"></i>';

}

/* vibration */

if(navigator.vibrate){

navigator.vibrate(30);

}

});

/* ========================= */
/* POPUP BOUTONS */
/* ========================= */

const popupButtons =
document.querySelectorAll(
".popup-btn"
);

popupButtons.forEach(button => {

button.addEventListener("click", () => {

showPopup(
"Service disponible bientôt"
);

if(navigator.vibrate){

navigator.vibrate(40);

}

});

});

/* ========================= */
/* NAVIGATION */
/* ========================= */

const app =
document.querySelector(".app");

const rewardPage =
document.querySelector(".reward-page");

const marketPage =
document.querySelector(".market-page");

const profilePage =
document.querySelector(".profile-page");

/* NAV BUTTONS */

const homeBtn =
document.getElementById("homeBtn");

const rewardBtn =
document.getElementById("rewardBtn");

const marketBtn =
document.getElementById("marketBtn");

const profileBtn =
document.getElementById("profileBtn");

const navItems =
document.querySelectorAll(
".nav-item"
);

/* RESET */

function resetPages(){

app.classList.add("hidden");

rewardPage.classList.add("hidden");

marketPage.classList.add("hidden");

profilePage.classList.add("hidden");

}

/* ACTIVE NAV */

function resetNav(){

navItems.forEach(item => {

item.classList.remove("active");

});

}

/* HOME */

homeBtn.addEventListener("click", () => {

resetPages();

resetNav();

app.classList.remove("hidden");

homeBtn.classList.add("active");

});

/* REWARD */

rewardBtn.addEventListener("click", () => {

resetPages();

resetNav();

rewardPage.classList.remove("hidden");

rewardBtn.classList.add("active");

});

/* MARKET */

marketBtn.addEventListener("click", () => {

resetPages();

resetNav();

marketPage.classList.remove("hidden");

marketBtn.classList.add("active");

});

/* PROFILE */

profileBtn.addEventListener("click", () => {

resetPages();

resetNav();

profilePage.classList.remove("hidden");

profileBtn.classList.add("active");

});

/* ========================= */
/* ROUE PREMIUM */
/* ========================= */

const wheel =
document.getElementById("wheel");

const spinBtn =
document.getElementById("spinBtn");

let degree = 0;

/* GAINS */

const rewards = [

"0 BCC",
"5 BCC",
"10 BCC",
"40 BCC",
"80 BCC",
"100 BCC"

];

spinBtn.addEventListener("click", () => {

degree +=
3600 + Math.floor(Math.random() * 360);

wheel.style.transform =
`rotate(${degree}deg)`;

/* vibration */

if(navigator.vibrate){

navigator.vibrate([100,50,100]);

}

/* popup */

showPopup(
"🎡 La roue tourne..."
);

/* RESULTAT */

setTimeout(() => {

const reward =

rewards[
Math.floor(
Math.random() *
rewards.length
)
];

showPopup(
`🎉 Bravo : ${reward}`
);

},5000);

});

/* ========================= */
/* TEXTE GROS BOUTON */
/* ========================= */

const quotes = [

"Bienvenue sur Baby Cash Coin",

"Le futur du wallet ivoirien",

"Gagnez des récompenses BCC",

"Votre portefeuille sécurisé",

"Le futur du paiement africain",

"Baby Cash Coin Côte d’Ivoire",

"Le wallet numérique premium",

"Envoyez et recevez vos BCC",

"Progressez et gagnez plus",

"Votre expérience crypto moderne"

];

const quoteTrack =
document.querySelector(
".quote-track"
);

let quoteIndex = 0;

setInterval(() => {

quoteIndex++;

if(
quoteIndex >= quotes.length
){

quoteIndex = 0;

}

quoteTrack.innerHTML =
`<span>${quotes[quoteIndex]}</span>`;

},4000);

/* ========================= */
/* NOTIFICATION */
/* ========================= */

const notifBtn =
document.querySelector(
".notif-btn"
);

notifBtn.addEventListener("click", () => {

showPopup(
"Aucune notification"
);

});

/* ========================= */
/* CENTRE NAV */
/* ========================= */

const centerNav =
document.querySelector(
".center-nav"
);

centerNav.addEventListener("click", () => {

showPopup(
"Bienvenue sur Baby Cash Coin"
);

if(navigator.vibrate){

navigator.vibrate(50);

}

});

/* ========================= */
/* ACTIONS */
/* ========================= */

const actionButtons =
document.querySelectorAll(
".action-btn"
);

actionButtons.forEach(btn => {

btn.addEventListener("click", () => {

showPopup(
"Fonction bientôt disponible"
);

});

});
