let descubiertas = 0;

const contador = document.getElementById("contador");
const contenedorContador = document.getElementById("contenedorContador");
const modalFinal = document.getElementById("modalFinal");

function voltear(tarjeta){

    const esFinal = tarjeta.classList.contains("tarjeta-final");

    if(esFinal && descubiertas < 11){
        return;
    }

    if(!tarjeta.classList.contains("descubierta")){
        descubiertas++;
        contador.textContent = descubiertas;
        tarjeta.classList.add("descubierta");
    }

    tarjeta.classList.toggle("activa");

    if(descubiertas === 11){
        desbloquearFinal();
    }

    if(esFinal && descubiertas === 12){
        contenedorContador.classList.add("completo");

        setTimeout(() => {
            modalFinal.classList.add("activo");
        }, 700);
    }
}

function desbloquearFinal(){
    const tarjetaFinal = document.querySelector(".tarjeta-final");

    tarjetaFinal.classList.remove("bloqueada");
    tarjetaFinal.classList.add("desbloqueada");

    tarjetaFinal.querySelector("i").className = "bi bi-heart-fill";
}

function cerrarModal(){
    modalFinal.classList.remove("activo");
}

function reiniciarTarjetas(){
    const tarjetas = document.querySelectorAll(".tarjeta");
    const tarjetaFinal = document.querySelector(".tarjeta-final");

    tarjetas.forEach(tarjeta => {
        tarjeta.classList.remove("activa");
        tarjeta.classList.remove("descubierta");
    });

    tarjetaFinal.classList.add("bloqueada");
    tarjetaFinal.classList.remove("desbloqueada");
    tarjetaFinal.querySelector("i").className = "bi bi-question-lg";

    descubiertas = 0;
    contador.textContent = descubiertas;
    contenedorContador.classList.remove("completo");
    modalFinal.classList.remove("activo");
}