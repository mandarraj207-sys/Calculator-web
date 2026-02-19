console.log("its working");

let currentInput = "";
let previousValue = null;
let operator = null;

const outputscreen = document.querySelector(".output");
const numbers = document.querySelectorAll("[data-number]")
const operators = document.querySelectorAll("[data-operator]");
const actions = document.querySelectorAll("[data-action]");
const controls = document.querySelector("[data-control]");
const keypad = document.querySelector(".keypad");
let calc_status = "on";

controls.addEventListener("click", () => {
  calc_status = calc_status === "off" ? "on" : "off";
  keypad.classList.toggle("inactive");
});

numbers.forEach(btn =>{
    btn.addEventListener("click", () => {
        if(calc_status !== "on") return;

    currentInput += btn.dataset.number;
    outputscreen.textContent = currentInput;
    });
});

operators.forEach(btn =>{
    btn.addEventListener("click", () => {
         if(calc_status !== "on") return;

        if(currentInput === "") return;

        previousValue = currentInput;
        currentInput = "";
        operator = btn.dataset.operator;
        outputscreen.textContent = "";
    });
});

actions.forEach(btn => {
  btn.addEventListener("click", () => {
    if(calc_status !== "on") return;

    if (btn.dataset.action === "delete") {
      currentInput = currentInput.slice(0, -1);
      outputscreen.textContent = currentInput;
    }

    if (btn.dataset.action === "clear") {
      currentInput = "";
      outputscreen.textContent = "";
    }

    if(btn.dataset.action === "="){
        if(previousValue === null || currentInput === "" || operator === null) {
            outputscreen.textContent = "Error";
            currentInput = "";
            previousValue = null;
            operator = null;
        }
        else{
            let number1 = parseFloat(currentInput);
            let number2 = parseFloat(previousValue);
            switch(operator){
                case "+" :
                    currentInput = String(number2 + number1);
                    break;
                case "-" :
                    currentInput = String(number2 - number1);
                    break;
                case "/" :
                    currentInput = String(number2 / number1);
                    break;
                case "*" :
                    currentInput = String(number2 * number1);
                    break;
            }
            previousValue = null;
            operator = null;
            outputscreen.textContent = currentInput;
        }
    }
  });
});

