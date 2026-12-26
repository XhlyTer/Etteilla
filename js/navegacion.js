const formulario = document.getElementById("form-situacion");
const campoSituacion = document.getElementById("situacion");
const pantallaInicio = document.getElementById("inicio");
const pantallaTirada = document.getElementById("pantalla-tirada");
const parrafoSituacion = document.getElementById("situacion-elegida"); 

formulario.addEventListener ("submit", (evento) => {
    evento.preventDefault();

    const situacion = campoSituacion.value;
    parrafoSituacion.textContent = situacion;

    pantallaInicio.hidden = true;
    pantallaTirada.hidden = false;
});

