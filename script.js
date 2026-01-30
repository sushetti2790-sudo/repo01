document.addEventListener('DOMContentLoaded', () => {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultContainer = document.getElementById('result-container');
    const resultValue = document.getElementById('result-value');
    const operationSelect = document.getElementById('operation-select');
    const operatorDisplay = document.getElementById('operator-display');

    // Update operator display on selection change
    operationSelect.addEventListener('change', () => {
        const operation = operationSelect.value;
        if (operation === 'add') {
            operatorDisplay.textContent = '+';
            // Maybe color change here if wanted
        } else if (operation === 'subtract') {
            operatorDisplay.textContent = '-';
        }
    });

    const calculate = () => {
        const val1 = parseFloat(num1Input.value);
        const val2 = parseFloat(num2Input.value);
        const operation = operationSelect.value;

        // Simple validation
        if (isNaN(val1) || isNaN(val2)) {
            // Shake animation for error
            if (isNaN(val1)) num1Input.focus();
            else num2Input.focus();

            // Visual feedback failure on the single button
            calculateBtn.style.backgroundColor = '#ef4444';
            calculateBtn.classList.add('shake'); // We could add a shake class if we defined it, or just transform
            calculateBtn.style.transform = 'translateX(5px)';
            setTimeout(() => { calculateBtn.style.transform = 'translateX(-5px)'; }, 100);
            setTimeout(() => {
                calculateBtn.style.transform = '';
                calculateBtn.style.backgroundColor = '';
            }, 500);

            return;
        }

        let result;
        if (operation === 'add') {
            result = val1 + val2;
        } else if (operation === 'subtract') {
            result = val1 - val2;
        }

        // Animate result change
        resultContainer.classList.remove('active');

        // Small delay to reset animation
        setTimeout(() => {
            // Format result if it has too many decimals
            const finalResult = Number.isInteger(result) ? result : parseFloat(result.toFixed(4));

            resultValue.textContent = finalResult;
            resultContainer.classList.add('active');
        }, 50);
    };

    calculateBtn.addEventListener('click', calculate);

    // Also trigger on Enter key in inputs
    const handleEnter = (e) => {
        if (e.key === 'Enter') {
            calculate();
        }
    };

    num1Input.addEventListener('keypress', handleEnter);
    num2Input.addEventListener('keypress', handleEnter);
});
