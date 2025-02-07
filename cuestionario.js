document.addEventListener("DOMContentLoaded", function() {
    const respuestasCorrectas = {
        q1: 'b',
        q2: 'f',
        q3: 'percepción',
        q4: 'b',
        q5: ['b', 'd'],
        q6: 'c',
        q7: 'a',
        q8: 'representación',
        q9: 'f',
        q10: 'b'
    };

    const retroalimentacion = {
        q1: 'La imagen y reputación que un profesional proyecta en línea.',
        q2: 'Falso. Ambas identidades son importantes, pero tienen diferentes enfoques.',
        q3: 'La percepción que otros tienen de ti en línea.',
        q4: 'Mantener un perfil actualizado y profesional.',
        q5: 'Usar contraseñas fuertes y únicas, y activar la autenticación de dos factores.',
        q6: 'Todas las anteriores.',
        q7: 'Para mejorar la visibilidad y oportunidades laborales.',
        q8: 'La representación de una persona en el mundo digital.',
        q9: 'Falso. La seguridad digital es importante para todos.',
        q10: 'Interactuar de manera respetuosa y profesional.'
    };

    document.getElementById("comprobar").addEventListener("click", function() {
        const formulario = document.getElementById("cuestionario");
        const resultado = document.getElementById("resultado");
        let todasRespondidas = true;
        let respuestasUsuario = {};
        let feedback = '';

        for (let [pregunta, respuesta] of Object.entries(respuestasCorrectas)) {
            const opciones = formulario.elements[pregunta];
            if (opciones) {
                if (opciones.type === 'radio' || opciones.type === 'checkbox') {
                    let respondida = false;
                    for (let opcion of opciones) {
                        if (opcion.checked) {
                            respondida = true;
                            if (opciones.type === 'checkbox') {
                                if (!respuestasUsuario[pregunta]) {
                                    respuestasUsuario[pregunta] = [];
                                }
                                respuestasUsuario[pregunta].push(opcion.value);
                            } else {
                                respuestasUsuario[pregunta] = opcion.value;
                            }
                        }
                    }
                    if (!respondida) {
                        todasRespondidas = false;
                        break;
                    }
                } else if (opciones.type === 'text') {
                    if (opciones.value.trim() === '') {
                        todasRespondidas = false;
                        break;
                    } else {
                        respuestasUsuario[pregunta] = opciones.value.trim().toLowerCase();
                    }
                }
            }
        }

        if (!todasRespondidas) {
            alert("Por favor, responde todas las preguntas antes de comprobar.");
            return;
        }

        let correctas = 0;
        for (let [pregunta, respuesta] of Object.entries(respuestasCorrectas)) {
            if (Array.isArray(respuesta)) {
                if (JSON.stringify(respuestasUsuario[pregunta]) === JSON.stringify(respuesta)) {
                    correctas++;
                    feedback += `<p>Pregunta ${pregunta.slice(1)}: Correcto</p>`;
                } else {
                    feedback += `<p>Pregunta ${pregunta.slice(1)}: Incorrecto. Respuesta correcta: ${retroalimentacion[pregunta]}</p>`;
                }
            } else {
                if (respuestasUsuario[pregunta] === respuesta) {
                    correctas++;
                    feedback += `<p>Pregunta ${pregunta.slice(1)}: Correcto</p>`;
                } else {
                    feedback += `<p>Pregunta ${pregunta.slice(1)}: Incorrecto. Respuesta correcta: ${retroalimentacion[pregunta]}</p>`;
                }
            }
        }

        resultado.innerHTML = `Has respondido correctamente ${correctas} de ${Object.keys(respuestasCorrectas).length} preguntas.<br>${feedback}`;
        document.getElementById("comprobar").style.display = "none";
        document.getElementById("reiniciar").style.display = "inline-block";
    });

    document.getElementById("reiniciar").addEventListener("click", function() {
        const formulario = document.getElementById("cuestionario");
        formulario.reset();
        document.getElementById("resultado").innerHTML = '';
        document.getElementById("comprobar").style.display = "inline-block";
        document.getElementById("reiniciar").style.display = "none";
    });
});