const formulario = document.getElementById("form-situacion");
const campoSituacion = document.getElementById("situacion");
const pantallaInicio = document.getElementById("inicio");
const pantallaTirada = document.getElementById("pantalla-tirada")

formulario.addEventListener ("submit", (evento) => {
    evento.preventDefault();

    const situacion = campoSituacion.value;
    console.log("situacion:", situacion);

    pantallaInicio.hidden = true;
    pantallaTirada.hidden = false;
});