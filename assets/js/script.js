const maxElements = 76;
const numeriDisponibili = [];

function generateTombolone(maxnum) {
  const tombolone = document.getElementById("tombolone");
  for (let i = 0; i < maxnum; i++) {
    const numberCell = document.createElement("div");
    numberCell.classList.add("cella-tombolone");
    const numberCellValue = document.createElement("h3");
    numberCellValue.innerText = i + 1;
    numberCell.appendChild(numberCellValue);
    tombolone.appendChild(numberCell);
    numeriDisponibili.push(i + 1); //Carico l'array di numeri disponibili con il numero massimo di elementi
  }
}

generateTombolone(5);

const button = document.getElementById("number-generator");
button.addEventListener("click", generateThenLightUp);

function generateThenLightUp() {
  let randomNumber = 0;
  allNumbers = document.querySelectorAll(".cella-tombolone");

  do {
    randomNumber = Math.ceil(Math.random() * maxElements);
  } while (numeriDisponibili.findIndex((number) => number === randomNumber) === -1);

  let arrayValueSlicer = 0;
  allNumbers.forEach((div) => {
    if (parseInt(div.innerText) === randomNumber) {
      div.classList.add("light-up");
      arrayValueSlicer = parseInt(div.innerText);
    }
  });
  numeriDisponibili.splice(
    numeriDisponibili.findIndex((number) => number === randomNumber),
    1
  );
  if (typeof numeriDisponibili[0] === "undefined") {
    button.style.display = "none";
  }

  console.log(typeof numeriDisponibili[0]);
}
