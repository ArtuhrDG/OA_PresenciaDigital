document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("card-html").addEventListener("click", function() {
        document.getElementById("seleccion-actividades").style.display = "none";
        document.getElementById("actividad-html").style.display = "block";
    });

    document.getElementById("card-h5p").addEventListener("click", function() {
        document.getElementById("seleccion-actividades").style.display = "none";
        document.getElementById("actividad-h5p").style.display = "block";
    });

    document.getElementById("card-wordwall").addEventListener("click", function() {
        document.getElementById("seleccion-actividades").style.display = "none";
        document.getElementById("actividad-wordwall").style.display = "block";
        loadWordWallActivity();
    });

     document.getElementById("card-html_1").addEventListener("click", function() {
        document.getElementById("seleccion-actividades").style.display = "none";
        document.getElementById("actividad-html_1").style.display = "block";
    });

    document.getElementById("back-html").addEventListener("click", function() {
        document.getElementById("actividad-html").style.display = "none";
        document.getElementById("seleccion-actividades").style.display = "flex";
    });

    document.getElementById("back-h5p").addEventListener("click", function() {
        document.getElementById("actividad-h5p").style.display = "none";
        document.getElementById("seleccion-actividades").style.display = "flex";
    });

    document.getElementById("back-wordwall").addEventListener("click", function() {
        document.getElementById("actividad-wordwall").style.display = "none";
        document.getElementById("seleccion-actividades").style.display = "flex";
    });

     document.getElementById("back-html_1").addEventListener("click", function() {
        document.getElementById("actividad-html_1").style.display = "none";
        document.getElementById("seleccion-actividades").style.display = "flex";
    });

    document.getElementById("verificar").addEventListener("click", function() {
        verificar();
        document.getElementById("verificar").style.display = "none";
        document.getElementById("reiniciar").style.display = "inline-block";
    });

    document.getElementById("reiniciar").addEventListener("click", function() {
        reiniciar();
        document.getElementById("verificar").style.display = "inline-block";
        document.getElementById("reiniciar").style.display = "none";
    });
});

function loadWordWallActivity() {
    const iframe = document.querySelector("#actividad-wordwall iframe");
    iframe.src = iframe.src; // Reload the iframe by resetting the src attribute
}

function verificar() {
    const respuestasCorrectas = {
        q1: "Facebook",
        q2: "Twitter",
        q3: "Instagram",
        q4: "YouTube",
        q5: "TikTok"
    };

    let puntaje = 0;
    
    for (let i = 1; i <= 5; i++) {
        let seleccion = document.getElementById("q" + i).value;
        let elemento = document.getElementById("q" + i).parentElement;
        
        if (seleccion === respuestasCorrectas["q" + i]) {
            elemento.style.background = "#d4edda"; // Verde claro
            elemento.style.border = "2px solid green";
            puntaje++;
            document.getElementById("audioCorrecto").play();
        } else {
            elemento.style.background = "#f8d7da"; // Rojo claro
            elemento.style.border = "2px solid red";
            document.getElementById("audioIncorrecto").play();
        }
    }

    document.getElementById("puntaje").innerHTML = `🎯 Puntuación: ${puntaje} / 5`;
}

function reiniciar() {
    for (let i = 1; i <= 5; i++) {
        let elemento = document.getElementById("q" + i).parentElement;
        elemento.style.background = "#f9f9f9"; // Fondo original
        elemento.style.border = "none";
        document.getElementById("q" + i).value = "";
    }
    document.getElementById("puntaje").innerHTML = "";
}
