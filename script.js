document.addEventListener('DOMContentLoaded', () => {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultContainer = document.getElementById('result-container');
    const resultValue = document.getElementById('result-value');

    // Helper to format number nicely (e.g. 1.2M or commas) can be added later
    // For now we stick to simple output but maybe limit decimals
    
    function calculateSum() {
        const val1 = parseFloat(num1Input.value);
        const val2 = parseFloat(num2Input.value);

        // Simple validation
        if (isNaN(val1) || isNaN(val2)) {
            // Shake animation for error
            if(isNaN(val1)) num1Input.focus();
            else num2Input.focus();
            
            calculateBtn.style.backgroundColor = '#ef4444'; // Red error color temporarily
            setTimeout(() => {
                calculateBtn.style.backgroundColor = ''; // Reset
            }, 500);
            return;
        }

        const sum = val1 + val2;

        // Animate result change
        resultContainer.classList.remove('active');
        
        // Small delay to reset animation
        setTimeout(() => {
            // Format result if it has too many decimals
            const formattedSum = Number.isInteger(sum) ? sum : parseFloat(sum.toFixed(4));
            
            // Count up animation effect if practical, or just text replace
            resultValue.textContent = formattedSum;
            resultContainer.classList.add('active');
        }, 50);
    }

    calculateBtn.addEventListener('click', calculateSum);

    // Also trigger on Enter key in inputs
    const handleEnter = (e) => {
        if (e.key === 'Enter') {
            calculateSum();
        }
    };

    num1Input.addEventListener('keypress', handleEnter);
    num2Input.addEventListener('keypress', handleEnter);
});
