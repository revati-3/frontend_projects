
let display = document.getElementById("display");

function appendValue(value) {

    if (display.value == "Error") {
        display.value = "";
    }

    let lastChar = display.value.slice(-1);

    let operators = ["+", "-", "*", "/"];

    if (operators.includes(lastChar) && operators.includes(value)) {
        return; // stop double operator
    }

    display.value += value;
}

function clearDisplay() {
 display.value ="";  
}
function deleteLast(){
    if(display.value=="Error")
    {
        display.value="";
    }else{
    display.value = display.value.slice(0,-1); 
}
    }
   
   /*new*/
    document.addEventListener("keydown", function (event) {

    if (!isNaN(event.key) || ["+", "-", "*", "/", "."].includes(event.key)) {
        appendValue(event.key);
    }

    if (event.key === "Enter") {
        Calculator();
    }

    if (event.key === "Backspace") {
        deleteLast();
    }
});
function Calculator() {
    try {
        /*if(display.value !=="")*/
         display.value = eval(display.value);
    } catch {
        display.value ="Error";
    }
}

