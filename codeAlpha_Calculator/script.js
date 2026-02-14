 let display = document.getElementById("display");

    // Add value to display
    function appendValue(value) {
        display.value += value;
    }

    // Clear display
    function clearDisplay() {
        display.value = "";
    }

    // Delete last character
    function deleteLast() {
        display.value = display.value.slice(0, -1);
    }

    // Calculate result
    function calculate() {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }

    // ===============================
    // Keyboard Support
    // ===============================

    document.addEventListener("keydown", function(event) {

        const key = event.key;

        // Allow numbers
        if (key >= "0" && key <= "9") {
            appendValue(key);
        }

        // Allow operators
        else if (key === "+" || key === "-" || key === "*" || key === "/" || key === ".") {
            appendValue(key);
        }

        // Enter = Calculate
        else if (key === "Enter") {
            event.preventDefault(); // Stop form submit
            calculate();
        }

        // Backspace = Delete
        else if (key === "Backspace") {
            deleteLast();
        }

        // Escape = Clear
        else if (key === "Escape") {
            clearDisplay();
        }

    });