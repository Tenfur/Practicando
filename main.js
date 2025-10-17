var elemento = document.getElementById("contenedor")

// DOM (Document Object Model)

for(var i = 0; i < 1; i++){
    var texto = document.createElement("p")
    texto.textContent = "Este es un elemento creado desde JS"


    elemento.appendChild(texto)

}

