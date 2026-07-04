const bodyBgColor = document.querySelector("body");
const coralBgButton = document.getElementById("coral");
const pinkBgButton = document.getElementById("pink");
const yellowBgButton = document.getElementById("yellow");
const aliceblueBgButton = document.getElementById("aliceblue");
const resetBgButton = document.getElementById("rgb(248, 240, 229)");

function changeBgColor(button){
    bodyBgColor.style.backgroundColor = button.id;
}

coralBgButton.addEventListener("click", () => {changeBgColor(coralBgButton)});
pinkBgButton.addEventListener("click", () => {changeBgColor(pinkBgButton)});
yellowBgButton.addEventListener("click", () => {changeBgColor(yellowBgButton)});
aliceblueBgButton.addEventListener("click", () => {changeBgColor(aliceblueBgButton)});
resetBgButton.addEventListener("click", () => {changeBgColor(resetBgButton)});