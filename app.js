let numero = 7;
let contador = 1;

mostrarPregunta();

function mostrarPregunta() {
    document.getElementById("pregunta").textContent = numero + " × " + contador + " = ?";
    document.getElementById("respuesta").value = "";
    document.getElementById("mensaje").textContent = "";
}

function verificar() {
    let respuestaUsuario = parseInt(document.getElementById("respuesta").value);
    let correcta = numero * contador;

    if (respuestaUsuario === correcta) {
        document.getElementById("mensaje").textContent = "✅ ¡Bien hecho!";
        document.getElementById("mensaje").style.color = "green";
        
        setTimeout(() => {
            contador++;
            if (contador <= 10) {
                mostrarPregunta();
            } else {
                document.getElementById("pregunta").textContent = "🎉 ¡Felicidades, terminaste!";
                document.getElementById("respuesta").style.display = "none";
                document.querySelectorAll("button")[0].style.display = "none";
            }
        }, 1000);
    } else {
        document.getElementById("mensaje").textContent = "❌ Intenta otra vez";
        document.getElementById("mensaje").style.color = "red";
    }
}

function compartirWhatsApp() {
    let texto = "¡Resuelve la tabla del 7 conmigo! 🎉";
    let enlace = prompt("Pega aquí el enlace de tu página:", "https://");
    if (enlace) {
        window.open("https://wa.me/?text=" + encodeURIComponent(texto + " " + enlace), "_blank");
    }
}
