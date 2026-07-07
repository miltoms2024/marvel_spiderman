const boton = document.querySelector('.boton-accion');
const contenedorResultado = document.getElementById('contador-resultado');
const pantallaMarvel = document.getElementById('pantalla-marvel');
const cuentaGlobal = document.getElementById('cuenta-global');
const spideyGif = document.getElementById('spideyGif');

let intervaloCuenta = null;

function actualizarCuentaAtras() {
    const fechaEstreno = new Date('July 24, 2026 00:00:00'); 
    const fechaHoy = new Date();
    const diferenciaTiempo = fechaEstreno - fechaHoy;

    if (diferenciaTiempo <= 0) {
        cuentaGlobal.innerHTML = `🎬 ¡YA ES EL ESTRENO!`;
        contenedorResultado.innerHTML = `🎬 ¡YA ES EL ESTRENO!`;
        clearInterval(intervaloCuenta);
        return;
    }

    const segundosTotales = Math.floor(diferenciaTiempo / 1000);
    const dias = Math.floor(segundosTotales / 86400);
    const horas = Math.floor((segundosTotales % 86400) / 3600);
    const minutos = Math.floor((segundosTotales % 3600) / 60);
    const segundos = segundosTotales % 60;

    const texto = `
        Faltan <strong>${dias} días</strong>,
        <strong>${horas} horas</strong>,
        <strong>${minutos} minutos</strong> y
        <strong>${segundos} segundos</strong> para Spider-Man 4.
    `;

    contenedorResultado.innerHTML = `🕷️ ${texto}`;
    cuentaGlobal.innerHTML = texto;
}

boton.addEventListener('click', () => {
    const visible = contenedorResultado.classList.contains('contador-visible');

    if (visible) {
        contenedorResultado.classList.remove('contador-visible');
        contenedorResultado.classList.add('contador-oculto');
        pantallaMarvel.classList.add('oculto');
        boton.innerHTML = 'CALCULAR ESTRENO';
        clearInterval(intervaloCuenta);
        return;
    }

    spideyGif.classList.remove('oculto');

    // Mostrar pantalla Marvel
    contenedorResultado.classList.remove('contador-oculto');
    contenedorResultado.classList.add('contador-visible');
    pantallaMarvel.classList.remove('oculto');
    boton.innerHTML = 'MINIMIZAR DETALLES';

    actualizarCuentaAtras();
    intervaloCuenta = setInterval(actualizarCuentaAtras, 1000);
});


// =========================
//   SPIDEY SIGUE EL RATÓN
// =========================

const spidey = document.getElementById("spideyGif");

let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

// Control para activar/desactivar movimiento con click
let seguirRaton = true;

document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});

function followMouse() {
    if (seguirRaton) {
        currentX += (targetX - currentX) * 0.1;
        currentY += (targetY - currentY) * 0.1;

        spidey.style.left = currentX + "px";
        spidey.style.top = currentY + "px";
    }

    requestAnimationFrame(followMouse);
}

followMouse();

// Click para alternar entre quieto / seguir
document.addEventListener("click", () => {
    seguirRaton = !seguirRaton;
});


// =========================
//         ZOOM
// =========================

let zoom = 1;

document.addEventListener("wheel", (e) => {
    if (e.deltaY < 0) {
        zoom += 0.1;
    } else {
        zoom -= 0.1;
    }

    zoom = Math.max(0.3, Math.min(zoom, 3));

    spidey.style.transform = `scale(${zoom})`;
});
