
/* ==========================================
   BIRTHDAY SOULS
   SISTEMA DE AVENTURA RPG
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. INICIAR PARTIDA
    // ======================================

    const startGame = document.querySelector(
        'a[href="#perfil"]'
    );

    if (startGame) {
        startGame.addEventListener("click", function () {
            mostrarNotificacion(
                "⚔️ ¡AVENTURA INICIADA!"
            );
        });
    }


    // ======================================
    // 2. NOTIFICACIONES RPG
    // ======================================

    function mostrarNotificacion(texto) {

        const anterior = document.querySelector(
            ".notificacion-rpg"
        );

        if (anterior) {
            anterior.remove();
        }

        const notificacion = document.createElement("div");

        notificacion.className = "notificacion-rpg";
        notificacion.textContent = texto;

        Object.assign(notificacion.style, {
            position: "fixed",
            top: "25px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "linear-gradient(135deg,#302044,#171326)",
            color: "#f7dc9a",
            padding: "18px 25px",
            border: "2px solid #dcb66e",
            borderRadius: "10px",
            boxShadow: "0 0 25px #9361e980",
            zIndex: "9999",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "16px",
            maxWidth: "90vw"
        });

        document.body.appendChild(notificacion);

        setTimeout(function () {
            notificacion.remove();
        }, 2800);
    }


    // ======================================
    // 3. DESBLOQUEAR NIVELES
    // ======================================

    const nivelesVisitados = new Set();

    const mensajesNiveles = {
        nivel1: "🌱 NIVEL 1: EL ORIGEN DESBLOQUEADO",
        nivel2: "🗺️ NIVEL 2: GRANDES AVENTURAS",
        nivel3: "⭐ NIVEL 3: RECUERDOS LEGENDARIOS",
        recompensa: "🏆 ¡MISIÓN COMPLETADA!"
    };

    const secciones = document.querySelectorAll(
        "#nivel1, #nivel2, #nivel3, #recompensa"
    );

    const observador = new IntersectionObserver(
        function (entradas) {

            entradas.forEach(function (entrada) {

                if (!entrada.isIntersecting) return;

                const id = entrada.target.id;

                if (!nivelesVisitados.has(id)) {

                    nivelesVisitados.add(id);

                    mostrarNotificacion(
                        mensajesNiveles[id]
                    );
                }
            });

        },
        {
            threshold: 0.25
        }
    );

    secciones.forEach(function (seccion) {
        observador.observe(seccion);
    });


    // ======================================
    // 4. SISTEMA DE FOTOGRAFÍAS
    // ======================================

    const fotos = document.querySelectorAll(
        ".galeria img, .perfil-fotos img"
    );

    // Crear visor de recuerdos
    const visor = document.createElement("div");

    Object.assign(visor.style, {
        display: "none",
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        background: "rgba(5, 4, 18, 0.95)",
        zIndex: "10000",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: "20px",
        cursor: "pointer"
    });

    visor.setAttribute("role", "dialog");
    visor.setAttribute("aria-label", "Visor de recuerdos");

    const imagenGrande = document.createElement("img");

    Object.assign(imagenGrande.style, {
        maxWidth: "90%",
        maxHeight: "80vh",
        objectFit: "contain",
        border: "4px solid #dcb66e",
        borderRadius: "12px",
        boxShadow: "0 0 40px #9361e980"
    });

    const textoVisor = document.createElement("p");

    textoVisor.textContent = "✖ Clic para cerrar el recuerdo";

    Object.assign(textoVisor.style, {
        color: "#dcb66e",
        marginTop: "20px",
        textAlign: "center"
    });

    visor.appendChild(imagenGrande);
    visor.appendChild(textoVisor);
    document.body.appendChild(visor);

    fotos.forEach(function (foto) {

        foto.style.cursor = "pointer";

        foto.addEventListener("click", function () {

            imagenGrande.src = foto.src;
            imagenGrande.alt = foto.alt;

            visor.style.display = "flex";
            document.body.style.overflow = "hidden";

        });

    });

    function cerrarVisor() {
        visor.style.display = "none";
        document.body.style.overflow = "";
    }

    visor.addEventListener("click", cerrarVisor);

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            cerrarVisor();
        }
    });


    // ======================================
    // 5. COFRE LEGENDARIO - PC Y CELULAR
    // ======================================

    const boton = document.getElementById("botonSorpresa");
    const carta = document.getElementById("mensajeSorpresa");

    if (boton && carta) {

        boton.setAttribute("type", "button");

        boton.addEventListener("click", function () {

            const abrir = carta.classList.contains("oculto");

            carta.classList.toggle("oculto", !abrir);
            boton.textContent = abrir
                ? "🔒 Cerrar recompensa"
                : "🎁 Abrir recompensa";

            if (abrir) {
                try {
                    mostrarNotificacion(
                        "🏆 ¡RECOMPENSA LEGENDARIA OBTENIDA!"
                    );
                    lanzarCelebracion();
                } catch (error) {
                    console.warn("Efecto no disponible:", error);
                }
            }

        });
    }



    // ======================================
    // 6. EFECTO DE CELEBRACIÓN
    // ======================================

    function lanzarCelebracion() {

        const simbolos = [
            "⭐", "✨", "💜", "🎉", "⚔️", "💛"
        ];

        for (let i = 0; i < 35; i++) {

            const particula = document.createElement("span");

            particula.textContent =
                simbolos[Math.floor(
                    Math.random() * simbolos.length
                )];

            const posicionX = Math.random() * 100;
            const retraso = Math.random() * 1000;

            Object.assign(particula.style, {
                position: "fixed",
                left: posicionX + "vw",
                top: "-40px",
                fontSize: "24px",
                pointerEvents: "none",
                zIndex: "9999"
            });

            document.body.appendChild(particula);

            const animacion = particula.animate(
                [
                    {
                        transform: "translateY(0) rotate(0deg)",
                        opacity: 1
                    },
                    {
                        transform: "translateY(110vh) rotate(720deg)",
                        opacity: 0
                    }
                ],
                {
                    duration: 2500 + Math.random() * 2000,
                    delay: retraso,
                    easing: "linear"
                }
            );

            animacion.onfinish = function () {
                particula.remove();
            };

        }
    }

});
