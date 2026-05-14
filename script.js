function calcularFisher(){

    let SCtrat = 963;
    let SCerror = 30;

    let glTrat = 3;
    let glError = 12;

    let CMtrat = SCtrat / glTrat;
    let CMerror = SCerror / glError;

    let F = CMtrat / CMerror;

    let Fcritica = 3.49;

    let mensaje = "";

    mensaje += "SC Tratamientos = " + SCtrat + "<br><br>";

    mensaje += "SC Error = " + SCerror + "<br><br>";

    mensaje += "CM Tratamientos = " + CMtrat + "<br><br>";

    mensaje += "CM Error = " + CMerror + "<br><br>";

    mensaje += "F Calculada = " + F.toFixed(2) + "<br><br>";

    mensaje += "F Crítica = " + Fcritica + "<br><br>";

    if(F > Fcritica){

        mensaje += "Se rechaza H0 <br><br>";

        mensaje += "Sí existen diferencias significativas entre fertilizantes.";

    }else{

        mensaje += "No existen diferencias significativas.";

    }

    document.getElementById("resultado").innerHTML = mensaje;
}