//PARAMS
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

//DATOS
const proformas = obtenerDatos("proformas");
const clientes = obtenerDatos("clientes");
const vehiculos = obtenerDatos("vehiculos");
const articulos = obtenerDatos("articulos");

const proforma = proformas.find(p => p.id === id);
const cliente = clientes.find(c => c.id == proforma.clienteId);
const vehiculo = vehiculos.find(v => v.id == proforma.vehiculoId);

document.getElementById("clienteNombre").textContent = cliente.nombre;
document.getElementById("vehiculoInfo").textContent = `${vehiculo.marca} ${vehiculo.modelo} - ${vehiculo.placa}`;
document.getElementById("fechaProforma").textContent = proforma.fecha;
document.getElementById("manoObra").textContent = `Q${proforma.manoObra}`;
document.getElementById("totalFinal").textContent = `Q${proforma.total}`;

//TABLA
const tablaDetalle = document.getElementById("tablaDetalle");

proforma.items.forEach(item => {
    const articulo = articulos.find(a => a.id == item.articuloId);

    tablaDetalle.innerHTML +=`
    <tr>
        <td>${articulo.nArticulo}</td>
        <td>Q${item.precio}</td>
        <td>${item.cantidad}</td>
        <td>Q${item.subtotal}</td>
    </tr>
    `;
});

//PDF
const btnPDF = document.getElementById("descargarPDF");

btnPDF.addEventListener("click", generarPDF);

function generarPDF(){
    const {jsPDF} = window.jspdf;
    const doc = new jsPDF();

    //COLORES
    const rojo = [220, 38, 38];
    const gris = [100, 100, 100];

    //ENCABEZADO
    doc.setFillColor(...rojo);
    doc.rect(0, 0, 220, 30, "F");

    //TITULO
    doc.setTextColor(255,255,255);
    doc.setFontSize(24);
    doc.text("TALLERPRO", 20, 20);

    //SUBTITULO
    doc.setFontSize(14);
    doc.text(`PROFORMA #${proforma.id}`, 140, 20);

    //RESETEAR COLOR
    doc.setTextColor(0,0,0);

    //DATOS
    doc.setFontSize(12);
    doc.text(`Cliente: ${cliente.nombre}`, 20, 50);
    doc.text(`Vehículo: ${vehiculo.marca} ${vehiculo.modelo} - ${vehiculo.placa}`, 20, 60);
    doc.text(`Fecha: ${proforma.fecha}`, 20, 70);

    //LINEA
    doc.setDrawColor(...gris);
    doc.line(20, 80, 190, 80);

    //FILAS TABLA
    const filas = [];
    proforma.items.forEach(item => {
        const articulo = articulos.find(a => a.id == item.articuloId);

        filas.push([
            articulo?.nArticulo || "", item.cantidad, "Q" + item.precio, "Q" + item.subtotal
        ]);
    });

    //TABLA

    doc.autoTable({
        startY: 90,
        head: [["Articulo", "Cantidad", "Precio", "Subtotal"]],
        body: filas, 
        theme: "grid",
        headStyles: {
            fillColor: [220, 38, 38],
            textColor: [255, 255, 255],
            fontStyle: "bold"
        },

        styles: {
            fontSize: 11,
            cellPadding: 4
        }
    });

    //POSICIÓN FINAL TABLA
    let y = doc.lastAutoTable.finalY + 20;

    //TOTALES
    y += 15;
    doc.setFontSize(12);
    doc.text("Mano de obra:", 120, y);
    doc.text("Q" + String(proforma.manoObra || 0), 170, y);
    y += 10;

    doc.setFontSize(16);
    doc.text("TOTAL:", 120, y);
    doc.text("Q" + String(proforma.total || 0), 170, y);

    //FIRMA
    y += 40;
    doc.line(20, y, 80, y);

    y += 8
    doc.setFontSize(11);
    doc.text("Firma cliente", 30, y);

    //PIE
    doc.setFontSize(10);
    doc.setFillColor(...gris);
    doc.text("Gracias por confiar en TallerPro", 20, 285);

    //DESCARGAR
    doc.save(`Proforma-${proforma.id}.pdf`);
}