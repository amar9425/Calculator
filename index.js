const result = document.querySelector(".resultBox");

const multiple = document.querySelector("#mult");
const division = document.querySelector("#division");
const substract = document.querySelector("#minus");
const add = document.querySelector("#plus");


const equals = document.querySelector("#equals");
const CC = document.querySelector("#CC")

const valueStack = [];
const operatorStack = [];
let value = 0;

CC.addEventListener("click",function(){
    value=0;
    result.textContent = value;
    valueStack=[]
    operatorStack=[]

})



// ================= EQUALS =================
equals.addEventListener("click", function () {

    if (!operatorStack.length || !valueStack.length) {
        result.textContent = value;
        return;
    }

    let operator = operatorStack.pop();
    let value1 = valueStack.pop();
    let output = 0;

    switch (operator) {
        case "*":
            output = value1 * value;
            break;
        case "/":
            output = value1 / value;
            break;
        case "+":
            output = value1 + value;
            break;
        case "-":
            output = value1 - value;
            break;
    }

    result.textContent = output;
    value = output; // next calculation ke liye
});

// ================= MULTIPLY =================
multiple.addEventListener("click", function () {
    valueStack.push(value);
    value = 0;
    result.textContent = value;

    if (operatorStack.length) operatorStack.pop();
    operatorStack.push("*");
});

// ================= DIVISION =================
division.addEventListener("click", function () {
    valueStack.push(value);
    value = 0;
    result.textContent = value;

    if (operatorStack.length) operatorStack.pop();
    operatorStack.push("/");
});

// ================= SUBTRACT =================
substract.addEventListener("click", function () {
    valueStack.push(value);
    value = 0;
    result.textContent = value;

    if (operatorStack.length) operatorStack.pop();
    operatorStack.push("-");
});

// ================= ADD =================
add.addEventListener("click", function () {
    valueStack.push(value);
    value = 0;
    result.textContent = value;

    if (operatorStack.length) operatorStack.pop();
    operatorStack.push("+");
});

// ================= NUMBERS =================
function handleClickNumber(number) {
    value = value * 10 + number;
    result.textContent = value;
}
