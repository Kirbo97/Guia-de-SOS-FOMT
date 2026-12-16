/* ************************************************************** */
/*  Funciones para desplazar el contenido de la caja por botones  */
/* ************************************************************** */

function Scroll_button_evento_villager (tip_bot,tip_cuad){ desplazar(tip_bot,tip_cuad,144.55,358); }

function Scroll_button_villager (tip_bot,tip_cuad) { desplazar(tip_bot,tip_cuad,300,500); }

function Scroll_button_marriage (tip_bot,tip_cuad) { desplazar(tip_bot,tip_cuad,638,520); }

function Scroll_button_lugares (tip_bot,tip_cuad) { 

    if (window.matchMedia("(orientation: landscape)").matches) { var móvil = 250; } else { var móvil = 235; }

    desplazar(tip_bot,tip_cuad,móvil ,600); 
}

function desplazar(tip_bot,tip_cuad,salto_móvil ,salto_comp) {
    var anchoVentana = window.innerWidth;
        
    if (anchoVentana <= 980) { // desplazamiento para cuando es el móvil
        if (tip_bot === 'arriba') {
            document.getElementById(tip_cuad).scrollTop -= salto_móvil ;
        } else if (tip_bot === 'abajo') {
            document.getElementById(tip_cuad).scrollTop += salto_móvil ;
        }
            
    } else if (anchoVentana > 980) { // desplazamiento para cuando es la computadora
        if (tip_bot === 'arriba') {
            document.getElementById(tip_cuad).scrollTop -= (salto_comp);
        } else if (tip_bot === 'abajo') {
            document.getElementById(tip_cuad).scrollTop += salto_comp;
        }   
    }
}

/* *********************************************************** */
/*  Funciones para que aparezca el scroll cuando sea necesario  */
/* *********************************************************** */

document.addEventListener("DOMContentLoaded", () => {
    const esMóvil = window.matchMedia("(max-width: 600px)");

    function actualizarContenedores() {
        document.querySelectorAll(".cont_obj_regalo").forEach(contenedor => {

            const objetos = contenedor.querySelectorAll(":scope > div");
            const limite = esMóvil.matches ? 12 : 22;

            if (objetos.length > limite) {
                contenedor.classList.add("scroll-container_reg");
            } else {
                contenedor.classList.remove("scroll-container_reg");
            }
        });
    }

    actualizarContenedores();
    esMóvil.addEventListener("change", actualizarContenedores);
});

/* ****************************************************** */
/*  Funciones para editar la tabla acorde de la estación  */
/* ****************************************************** */

function cambiarTemporada(num){ cambiar_estación (num,0,4); }

function cambiarTemporada_mascota(num){ cambiar_estación (num,1,4); }

function cambiarTemporada_tienda(num){ cambiar_estación (num,1,3); }

function cambiarTemporada_recursos(num){ cambiar_estación (num,1,4); }

function cambiar_lista(num){ cambiar_peces(num,1); }

function cambiar_receta(num){ cambiar_pagina(num,1); }

function cambiar_regalo(num,x){ cambiar_gustos(num,1,x); }

function cambiar_mineral(num){ cambiar_pagina_mineral(num,1); }

function cambiar_estación (num,i,cant){
    let encabezado = document.getElementById("estación");
    let titulo = document.getElementById("TituloEstación");
    let lista_estación = document.getElementById("calendario" + num);

    // Si ya está visible, ocultarla
    if (lista_estación.style.display === "block") {
        lista_estación.style.display = "none";
        encabezado.style.backgroundColor = "#757a74";
        document.getElementById("calendario"+"0").style.display="block";
        return;
    }

    // Ocultar todas las listas
    for(i;i<=cant;i++){ document.getElementById("calendario"+i).style.display="none"; }
    
    // Mostrar la seleccionada
    document.getElementById("calendario"+num).style.display="block";

    if(num==1){ // primavera 
        encabezado.style.backgroundColor="#84f16e"; 
        titulo.textContent="Calendario de Primavera";
    } 

    if(num==2){ // verano
        encabezado.style.backgroundColor="#f2e88c";
        titulo.textContent="Calendario de Verano"; 
    }

    if(num==3){  // otoño
        encabezado.style.backgroundColor="#f7b05f"; 
        titulo.textContent="Calendario de Otoño"; 
    }

    if(num==4){  // invierno
        encabezado.style.backgroundColor="#7ed1f5"; 
        titulo.textContent="Calendario de Invierno"; 
    }
}

function cambiar_peces(num,i){
    let lista_peces = document.getElementById("lista" + num);

    // Si ya está visible, ocultarla
    if (lista_peces.style.display === "block") {
        lista_peces.style.display = "none";
        return;
    }

    // Ocultar todas las listas
    for(i;i<=3;i++){ document.getElementById("lista"+i).style.display="none"; }

    // Mostrar la seleccionada
    lista_peces.style.display = "block";
}

function cambiar_pagina(num,i){
    let lista_recetas = document.getElementById("lista_receta" + num);

    // Si ya está visible, ocultarla
    if (lista_recetas.style.display === "block") {
        lista_recetas.style.display = "none";
        return;
    }
    // Ocultar todas las listas
    for(i;i<=5;i++){ document.getElementById("lista_receta"+i).style.display="none"; }

    // Mostrar la seleccionada
    lista_recetas.style.display = "block";
}

function cambiar_gustos(num,i,x){
    let lista_regalo = document.getElementById("lista_regalo" + num);

    // Si ya está visible, ocultarla
    if (lista_regalo.style.display === "block") {
        lista_regalo.style.display = "none";
        return;
    }

    // Ocultar todas las listas
    for(i;i<=x;i++){ 
        if(num>4 && x==4){
            document.getElementById("lista_regalo"+(i+4)).style.display="none"; 
        } else if(num<5 || (num<6  && x==5)) {
            document.getElementById("lista_regalo"+i).style.display="none";
        }
    }

    // Mostrar la seleccionada
    lista_regalo.style.display = "block";
}

function cambiar_pagina_mineral(num,i){
    let lista_Mineral = document.getElementById("lista_" + num);

    // Si ya está visible, ocultarla
    if (lista_Mineral.style.display === "block") {
        lista_Mineral.style.display = "none";
        return;
    }

    // Ocultar todas las listas
    for(i;i<=4;i++){ document.getElementById("lista_"+i).style.display="none"; }

    // Mostrar la seleccionada
    lista_Mineral.style.display = "block";
}
