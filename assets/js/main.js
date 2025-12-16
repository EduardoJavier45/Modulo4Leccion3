// Calculadora de Área de Círculo

// Pedir el diámetro al usuario mediante prompt
var diametro = prompt("Ingrese el diámetro del círculo:");

// Convertir el diámetro a número
diametro = parseFloat(diametro);

// Calcular el radio (diámetro dividido por 2)
var radio = diametro / 2;

// Calcular el área usando Math.PI y Math.pow()
// Fórmula: área = PI * radio^2
var area = Math.PI * Math.pow(radio, 2);

// Redondear el resultado a 2 decimales
area = area.toFixed(2);

// Mostrar resultado en la consola del navegador
console.log("Diámetro ingresado: " + diametro);
console.log("Radio calculado: " + radio);
console.log("Área del círculo: " + area);

// Mostrar resultado en un cuadro de alerta
alert("El área del círculo es: " + area);

// Mostrar resultado en la página HTML
document.write("<h2>Resultado del Cálculo</h2>");
document.write("<p><strong>Diámetro ingresado:</strong> " + diametro + "</p>");
document.write("<p><strong>Radio:</strong> " + radio + "</p>");
document.write("<p><strong>Área del círculo:</strong> " + area + "</p>");
document.write("<p><em>Fórmula utilizada: Área = π × radio²</em></p>");
