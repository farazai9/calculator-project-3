const display = document.getElementById("display");
const buttons = document.querySelectorAll('td:not(#display)');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        let value = button.innerText;

        if (value === 'C') {
            // Clear display
            display.innerText = '';
        } else if (value === '=') {
            // Evaluate expression
            try {
                if (display.innerText !== '') {
                    display.innerText = eval(display.innerText);
                }
            } catch {
                display.innerText = 'Error';
            }
        } else if (value === '√') {
            // Square root
            if (display.innerText !== '') {
                try {
                    display.innerText = Math.sqrt(eval(display.innerText));
                } catch {
                    display.innerText = 'Error';
                }
            }
        } else if (value === 'x2' || value === 'x²') {
            // Square
            if (display.innerText !== '') {
                try {
                    display.innerText = Math.pow(eval(display.innerText), 2);
                } catch {
                    display.innerText = 'Error';
                }
            }
        } else {
            // Default: numbers, operators, brackets
            if (display.innerText === 'Error') display.innerText = '';
            display.innerText += value;
        }
    });
});
