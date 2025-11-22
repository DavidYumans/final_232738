function calcularDescuento() {
	let precio = parseFloat(document.getElementById("precio").value);
	let descuento = parseFloat(document.getElementById("descuento").value);
	let descripcion = document.getElementById("descripcion").value;

	let precioFinal = precio - (precio * descuento / 100);
	precioFinal = precioFinal.toFixed(2);

	document.getElementById("resultado").innerHTML =
		`Producto: <strong>${descripcion}</strong><br>Nuevo Precio: <strong>Q${precioFinal}</strong>`;

     if (isNaN(precio) || isNaN(descuento)) {
		document.getElementById("resultado").innerText = "Debe Ingresar precio y porcentaje validos.";
		return;
	}

	if (precio <= 30) {
		alert("No aplica porque el precio es menor de 30");
		document.getElementById("resultado").innerText = "El precio es menor de 30, no aplica descuento.";
		return;
	}

}