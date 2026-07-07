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

    // Activar GIF
    spideyGif.classList.remove('oculto');
    setTimeout(() => {
        spideyGif.classList.add('oculto');
    }, 3000);

    // Mostrar pantalla Marvel
    contenedorResultado.classList.remove('contador-oculto');
    contenedorResultado.classList.add('contador-visible');
    pantallaMarvel.classList.remove('oculto');
    boton.innerHTML = 'MINIMIZAR DETALLES';

    actualizarCuentaAtras();
    intervaloCuenta = setInterval(actualizarCuentaAtras, 1000);
});
