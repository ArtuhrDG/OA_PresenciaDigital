document.addEventListener("DOMContentLoaded", () => {
    // Juego interactivo
    const tarjetas = [
        { texto: "Usar mayúsculas para enfatizar un mensaje.", correcta: false },
        { texto: "Responder siempre con respeto y empatía.", correcta: true },
        { texto: "Citar fuentes al compartir contenido ajeno.", correcta: true },
        { texto: "Enviar mensajes sin revisar la ortografía.", correcta: false },
        { texto: "Evitar discusiones ofensivas en foros.", correcta: true },
        { texto: "Compartir información privada de otras personas.", correcta: false }
    ];

    const contenedorTarjetas = document.getElementById("tarjetas");
    const mensajeJuego = document.getElementById("mensaje-juego");

    tarjetas.forEach((tarjeta, index) => {
        const div = document.createElement("div");
        div.className = "tarjeta";
        div.textContent = tarjeta.texto;
        div.dataset.correcta = tarjeta.correcta;

        div.addEventListener("click", () => {
            div.classList.toggle("seleccionada");
        });

        contenedorTarjetas.appendChild(div);
    });

    document.getElementById("verificar").addEventListener("click", () => {
        const seleccionadas = document.querySelectorAll(".tarjeta.seleccionada");
        let correctas = 0;
        let incorrectas = 0;

        seleccionadas.forEach(tarjeta => {
            if (tarjeta.dataset.correcta === "true") {
                correctas++;
            } else {
                incorrectas++;
            }
        });

        const totalCorrectas = tarjetas.filter(t => t.correcta).length;

        if (correctas === totalCorrectas && incorrectas === 0) {
            mensajeJuego.textContent = "¡Perfecto! Identificaste todas las buenas prácticas correctamente.";
            mensajeJuego.style.color = "green";
        } else {
            mensajeJuego.textContent = `Respuestas correctas: ${correctas}. Respuestas incorrectas: ${incorrectas}.`;
            mensajeJuego.style.color = "red";
        }
    });

    // Autoevaluación
    const preguntas = [
        { question: "¿Qué es Netiqueta?", options: ["Normas de comportamiento en línea", "Diseño de redes sociales"], answer: 0 },
        { question: "¿Cuál es una buena práctica para mantener una presencia digital profesional?", options: ["Usar fotos informales", "Configurar la privacidad"], answer: 1 },
    ];

    const ulPreguntas = document.getElementById("preguntas");
    preguntas.forEach((q, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <p>${q.question}</p>
            <select id="q${index}">
                ${q.options.map((option, i) => `<option value="${i}">${option}</option>`).join("")}
            </select>
        `;
        ulPreguntas.appendChild(li);
    });

    document.getElementById("evaluar").addEventListener("click", () => {
        let score = 0;
        preguntas.forEach((q, index) => {
            const userAnswer = document.getElementById(`q${index}`).value;
            if (parseInt(userAnswer) === q.answer) score++;
        });
        document.getElementById("resultado").textContent = `Tu puntuación es ${score}/${preguntas.length}`;
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    function showTab(index) {
        tabs.forEach(t => t.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        tabs[index].classList.add("active");
        contents[index].classList.add("active");
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => showTab(index));
    });

    showTab(0);

    // Modal
    const modal = document.getElementById("modal-bienvenida");
    const cerrarModal = document.getElementById("cerrar-modal");

    modal.style.display = "flex";

    cerrarModal.addEventListener("click", () => {
        modal.classList.add("hidden");
        setTimeout(() => modal.remove(), 500);
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const subTabs = document.querySelectorAll(".sub-tab");
    const subTabContents = document.querySelectorAll(".sub-tab-content");

    function showSubTab(subTabId) {
        // Remueve la clase 'active' de todas las pestañas y contenido
        subTabs.forEach(tab => tab.classList.remove("active"));
        subTabContents.forEach(content => content.classList.remove("active"));

        // Activa la pestaña seleccionada y su contenido
        document.querySelector(`[data-subtab="${subTabId}"]`).classList.add("active");
        document.getElementById(subTabId).classList.add("active");
    }

    // Asignar evento de clic a cada subpestaña
    subTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const subTabId = tab.getAttribute("data-subtab");
            showSubTab(subTabId);
        });
    });

    // Mostrar por defecto el primer subtema
    showSubTab("subtema1");
});

