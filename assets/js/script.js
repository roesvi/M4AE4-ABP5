// Actividad 1: Sumatoria hasta n
function calculateSum() {
    const n = parseInt(document.getElementById('num1').value);
    if (isNaN(n) || n >= 100 || n < 1) {
        document.getElementById('result1').innerHTML = "Por favor ingrese un número entero válido (1 ≤ n < 100).";
        return;
    }
    
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    
    document.getElementById('result1').innerHTML = `La sumatoria de 1 hasta ${n} es: ${sum}`;
}

// Actividad 2: Verificar número primo
function checkPrime() {
    const num = parseInt(document.getElementById('num2').value);
    if (isNaN(num) || num < 1) {
        document.getElementById('result2').innerHTML = "Por favor ingrese un número entero positivo.";
        return;
    }
    
    if (num === 1) {
        document.getElementById('result2').innerHTML = "1 no es considerado un número primo.";
        return;
    }
    
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
    
    document.getElementById('result2').innerHTML = isPrime 
        ? `${num} es un número primo.` 
        : `${num} no es un número primo.`;
}

// Actividad 3: Cuenta regresiva
function countDown() {
    const n = parseInt(document.getElementById('num3').value);
    if (isNaN(n) || n >= 100 || n < 1) {
        document.getElementById('result3').innerHTML = "Por favor ingrese un número entero válido (1 ≤ n < 100).";
        return;
    }
    
    let countdown = [];
    for (let i = n; i >= 1; i--) {
        countdown.push(i);
    }
    
    document.getElementById('result3').innerHTML = `Cuenta regresiva: ${countdown.join(', ')}`;
}

// Actividad 4: Sumatoria de números pares
function sumEvenNumbers() {
    const n = parseInt(document.getElementById('num4').value);
    if (isNaN(n) || n <= 10 || n >= 1000) {
        document.getElementById('result4').innerHTML = "Por favor ingrese un número entero válido (10 < n < 1000).";
        return;
    }
    
    let sum = 0;
    let array = [];
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            array.push(i); 
            sum += i;
        }
    }
    
    document.getElementById('result4').innerHTML = `La sumatoria de números pares hasta ${n} es: ${sum}.   (${array.join('+ ')}=${sum})`;
}

// Actividad 5: Tabla de multiplicar
function showMultiplicationTable() {
    const n = parseInt(document.getElementById('num5').value);
    if (isNaN(n) || n < 1) {
        document.getElementById('result5').innerHTML = "Por favor ingrese un número entero positivo.";
        return;
    }
    
    let table = `<h3>Tabla de multiplicar del ${n}</h3>`;
    for (let i = 1; i <= 12; i++) {
        table += `${n} x ${i} = ${n * i}<br>`;
    }
    
    document.getElementById('result5').innerHTML = table;
}

// Actividad 6: Ordenar arreglo
function sortArray() {
    const input = document.getElementById('array6').value.trim();
    if (!input) {
        document.getElementById('result6').innerHTML = "Por favor ingrese números separados por comas.";
        return;
    }
    
    const numbers = input.split(',').map(item => {
        const num = parseFloat(item.trim());
        return isNaN(num) ? null : num;
    }).filter(item => item !== null);
    
    if (numbers.length === 0) {
        document.getElementById('result6').innerHTML = "No se encontraron números válidos en el input.";
        return;
    }
    
    // Ordenar ascendentemente
    numbers.sort((a, b) => a - b);
    
    document.getElementById('result6').innerHTML = `
        <p>Arreglo original: [${input}]</p>
        <p>Arreglo ordenado: [${numbers.join(', ')}]</p>
    `;
}