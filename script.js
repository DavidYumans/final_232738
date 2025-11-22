function calcularDescuento() {
	let precio = parseFloat(document.getElementById("precio").value);
	let descuento = parseFloat(document.getElementById("descuento").value);
	let descripcion = document.getElementById("descripcion").value;

	let precioFinal = precio - (precio * descuento / 100);
	precioFinal = precioFinal.toFixed(2);

	document.getElementById("resultado").innerHTML =
		`Producto: <strong>${descripcion}</strong><br>Nuevo Precio: <strong>Q${precioFinal}</strong>`;

}