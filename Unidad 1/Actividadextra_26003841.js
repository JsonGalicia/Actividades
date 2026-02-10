let jugar = true;

while (jugar) {

   
    let numeroComputadora = Math.floor(Math.random() * 9) + 1;

   
    let numeroUsuario;
    do {
        numeroUsuario = parseInt(prompt("Ingresa un número entre 1 y 9:"));
    } while (numeroUsuario < 1 || numeroUsuario > 9);

 
    let eleccion = prompt(
        "Adivina si tu número es MAYOR, MENOR o IGUAL al de la computadora:"
    ).toLowerCase();

    let resultado = "";
    let acierto = false;

 
    if (numeroUsuario > numeroComputadora && eleccion === "mayor") {
        resultado = "mayor";
        acierto = true;
    } else if (numeroUsuario < numeroComputadora && eleccion === "menor") {
        resultado = "menor";
        acierto = true;
    } else if (numeroUsuario === numeroComputadora && eleccion === "igual") {
        resultado = "igual";
        acierto = true;
    } else {
        if (numeroUsuario > numeroComputadora) resultado = "mayor";
        else if (numeroUsuario < numeroComputadora) resultado = "menor";
        else resultado = "igual";
    }


    if (acierto) {
        alert(
            "La computadora eligió " + numeroComputadora +
            ", usted eligió " + numeroUsuario +
            ". Su elección es " + resultado +
            ". ¡Ha adivinado!"
        );
    } else {
        alert(
            "La computadora eligió " + numeroComputadora +
            ", usted eligió " + numeroUsuario +
            ". Su elección es " + resultado +
            ". No ha adivinado."
        );
    }


    let respuesta = prompt("¿Desea jugar otra vez? (SI / NO)").toUpperCase();

    if (respuesta !== "SI") {
        alert("Gracias por jugar.\nNombre: Yeison Galicia\nCarnet: 26003841");
        jugar = false;
    }
}