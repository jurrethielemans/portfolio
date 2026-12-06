
const html = document.documentElement;
const knop = document.getElementById("modus-knop");
const zon = document.getElementById("zon");
const maan = document.getElementById("maan");

function zetModus(donker) {
    html.classList.toggle("dark", donker);
    if (zon && maan) {
        zon.style.display = donker ? "block" : "none";
        maan.style.display = donker ? "none" : "block";
    }
}

const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

if (knop) {
    knop.addEventListener("click", () => {
        const donker = !html.classList.contains("dark");
        zetModus(donker);
        localStorage.setItem("modus", donker ? "donker" : "licht");
    });
}
