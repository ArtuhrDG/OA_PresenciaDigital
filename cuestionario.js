document.addEventListener("DOMContentLoaded", function() {
    const respuestasCorrectas = {
        q1: 'a',
        q2: 'b',
        q3: ['a', 'c'],
        q4: 'true',
        q5: 'identidad digital profesional',
        q6: 'b',
        q7: 'a',
        q8: 'c',
        q9: 'seguridad digital',
        q10: 'false'
    };

    const retroalimentacion = {
        q1: 'La presencia digital profesional es la forma en que nos mostramos en internet con un enfoque laboral.',
        q2: 'La identidad digital profesional se centra en la carrera y la reputación laboral.',
        q3: 'Elementos clave incluyen: Perfil actualizado en LinkedIn, Contenido relevante en el campo laboral.',
        q4: 'Verdadero. La reputación online es crucial para la seguridad digital.',
        q5: 'La identidad digital profesional es cómo nos presentamos en línea en un contexto laboral.',
        q6: 'LinkedIn es una herramienta clave para una presencia digital efectiva.',
        q7: 'Una buena práctica es mantener un perfil actualizado y profesional.',
        q8: 'Para mejorar la visibilidad y oportunidades laborales.',
        q9: 'La seguridad digital es esencial para proteger nuestra reputación online.',
        q10: 'Falso. La seguridad digital es importante para todos.'
    };

    document.getElementById("comprobar").addEventListener("click", function() {
        const formulario = document.getElementById("cuestionario");
        const resultado = document.getElementById("resultado");
        let todasRespondidas = true;
        let correctas = 0;

        for (let [pregunta, respuesta] of Object.entries(respuestasCorrectas)) {
            const elementos = formulario.elements[pregunta];
            const retroElement = document.getElementById(`retro-${pregunta}`);
            const questionElement = document.getElementById(`question-${pregunta}`);
            let respuestaUsuario;

            // Determinar tipo de pregunta
            if (Array.isArray(respuesta)) { // Pregunta de checkbox
                respuestaUsuario = Array.from(elementos)
                    .filter(input => input.checked)
                    .map(input => input.value);
                    
                if (respuestaUsuario.length === 0) {
                    todasRespondidas = false;
                }
            } else if (elementos instanceof HTMLSelectElement) { // Select
                respuestaUsuario = elementos.value;
                if (respuestaUsuario === '') todasRespondidas = false;
            } else if (elementos[0]?.type === 'radio') { // Radio buttons
                const selected = Array.from(elementos).find(radio => radio.checked);
                respuestaUsuario = selected ? selected.value : null;
                if (!selected) todasRespondidas = false;
            } else { // Text input
                respuestaUsuario = elementos.value.trim().toLowerCase();
                if (respuestaUsuario === '') todasRespondidas = false;
            }

            // Validar respuesta
            if (todasRespondidas) {
                let esCorrecta = false;
                
                if (Array.isArray(respuesta)) {
                    const usuarioSorted = [...respuestaUsuario].sort();
                    const correctaSorted = [...respuesta].sort();
                    esCorrecta = JSON.stringify(usuarioSorted) === JSON.stringify(correctaSorted);
                } else {
                    esCorrecta = respuestaUsuario === respuesta;
                }

                if (esCorrecta) {
                    correctas++;
                    retroElement.innerHTML = '<i class="fas fa-check-circle"></i> Correcto';
                    questionElement.classList.add('correct');
                } else {
                    retroElement.innerHTML = `<i class="fas fa-times-circle"></i> Incorrecto. ${retroalimentacion[pregunta]}`;
                    questionElement.classList.add('incorrect');
                }
            }
        }

        if (!todasRespondidas) {
            alert("Por favor, responde todas las preguntas antes de comprobar.");
            return;
        }

        resultado.innerHTML = `Has respondido correctamente ${correctas} de ${Object.keys(respuestasCorrectas).length} preguntas.`;
        document.getElementById("comprobar").style.display = "none";
        document.getElementById("reiniciar").style.display = "inline-block";
    });

    document.getElementById("reiniciar").addEventListener("click", function() {
        const formulario = document.getElementById("cuestionario");
        formulario.reset();
        document.querySelectorAll('.feedback').forEach(el => {
            el.innerHTML = '';
        });
        document.querySelectorAll('.question').forEach(el => {
            el.classList.remove('correct', 'incorrect');
        });
        document.getElementById("resultado").innerHTML = '';
        document.getElementById("comprobar").style.display = "inline-block";
        document.getElementById("reiniciar").style.display = "none";
    });
});