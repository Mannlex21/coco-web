// Textos de /guia. Los nombres de botones son los de las apps: si cambian allá, cambiar aquí.
export interface Paso {
  titulo: string;
  texto: string;
  consejo: string;
  img: string;
  /** Punto que marca dónde tocar, en % de la captura. */
  marca: [number, number];
  enlace?: { href: string; texto: string };
}

export const PASOS_NEGOCIO: Paso[] = [
  { titulo: "Crea tu cuenta", texto: "Abre Coco Negocios, toca «Regístrate» y llena tu nombre, celular, correo y contraseña. También puedes entrar con Google.", consejo: "La contraseña lleva 8 caracteres o más, con mayúscula, minúscula y número.", img: "neg-cuenta", marca: [50, 77] },
  { titulo: "Registra tu negocio", texto: "Pon el nombre, el giro, la dirección y una reseña corta. Si ya tienes uno, en Perfil toca «Registrar otro negocio».", consejo: "Elige bien el giro: así te encuentran tus clientes.", img: "neg-registro", marca: [45, 34], enlace: { href: "/guia/negocios/menu", texto: "Cómo armar el menú de tu giro" } },
  { titulo: "Sube portada y logo", texto: "En la información del negocio toca la portada o el logo, elige la foto y guarda.", consejo: "La portada es horizontal y el logo cuadrado.", img: "neg-portada", marca: [42, 30], enlace: { href: "/guia/negocios/fotos", texto: "Medidas y consejos de fotos" } },
  { titulo: "Crea una sección", texto: "En Catálogo toca «Nueva Sección». Es el título que agrupa tus productos.", consejo: "Pon primero lo que más vendes.", img: "neg-seccion", marca: [67, 84] },
  { titulo: "Agrega un producto", texto: "Nombre, foto, precio y descripción. Al terminar toca «Guardar cambios» y agrégalo a una sección.", consejo: "Un producto sin sección es un borrador: tus clientes no lo ven.", img: "neg-producto", marca: [50, 91], enlace: { href: "/guia/negocios/fotos", texto: "¿Qué foto subo?" } },
  { titulo: "Pon tu horario", texto: "En Horarios marca tus días y horas, y activa «Abrir y cerrar automáticamente».", consejo: "El día que no abras, déjalo cerrado.", img: "neg-horario", marca: [87, 18] },
  { titulo: "Elige tus zonas y el envío", texto: "En «Zonas que atiendes» toca «Agregar zonas». El costo de envío se pone en la información del negocio.", consejo: "Empieza cerca; puedes agregar más zonas después.", img: "neg-zonas", marca: [50, 92] },
  { titulo: "Abre tu negocio", texto: "En Inicio, enciende el interruptor de «Estado del negocio».", consejo: "Solo recibes pedidos cuando dice «Abierto».", img: "neg-abrir", marca: [87, 19] },
  { titulo: "Acepta un pedido", texto: "Cuando suene el aviso, abre el pedido, revisa qué pidieron y toca «Aceptar pedido».", consejo: "Tienes 10 minutos para responder.", img: "neg-aceptar", marca: [57, 93] },
  { titulo: "Elige quién reparte", texto: "Lo entregas tú, se lo asignas a tu repartidor o lo anuncias a repartidores independientes.", consejo: "Puedes decidirlo distinto en cada pedido.", img: "neg-reparto", marca: [50, 60] },
];

export const PASOS_REPARTIDOR: Paso[] = [
  { titulo: "Crea tu cuenta", texto: "Abre Coco Repartidor, toca «Regístrate» y llena tus datos. También puedes entrar con Google.", consejo: "Coco revisa y aprueba tu cuenta antes de que puedas repartir.", img: "rep-cuenta", marca: [50, 77] },
  { titulo: "Registra tu vehículo", texto: "Elige el tipo (bicicleta, moto, auto, camioneta, van o camión) y toca «Guardar vehículo».", consejo: "Necesitas al menos un vehículo registrado.", img: "rep-vehiculo", marca: [50, 93] },
  { titulo: "Elige tus zonas", texto: "En «Zonas donde trabajas» toca «Agregar zonas».", consejo: "Como independiente solo te llegan pedidos de esas zonas.", img: "rep-zonas", marca: [50, 92] },
  { titulo: "Conéctate", texto: "En Inicio enciende el interruptor. Cuando dice «En línea» ya puedes recibir ofertas.", consejo: "Deja activados los avisos y el volumen de tu celular.", img: "rep-linea", marca: [85, 19] },
  { titulo: "Acepta una oferta", texto: "Revisa dónde recoges, a dónde va y cuánto ganas. Si te conviene, toca «Aceptar pedido».", consejo: "La oferta dura poco: mira el reloj del botón.", img: "rep-oferta", marca: [55, 94] },
  { titulo: "Recoge y entrega", texto: "En el negocio toca «Confirmar recolección». Al entregar, pide al cliente su PIN.", consejo: "Sin el PIN no se cierra la entrega.", img: "rep-recoger", marca: [57, 93] },
  { titulo: "Entrega el efectivo", texto: "En Historial revisa «Efectivo por entregar» y, cuando pagues al negocio, toca «Ya entregué el efectivo».", consejo: "El negocio confirma que lo recibió.", img: "rep-efectivo", marca: [68, 90] },
  { titulo: "Únete a un negocio", texto: "En «Mi código» toca «Generar código» y dáselo al dueño. Después acepta su invitación.", consejo: "El código sirve una sola vez y vence en 24 horas.", img: "rep-codigo", marca: [50, 44] },
  { titulo: "Pide ayuda", texto: "En Perfil baja hasta «Ayuda y soporte», o escríbenos por WhatsApp al 323 100 0781.", consejo: "Cuéntanos qué pantalla ves; una captura ayuda mucho.", img: "rep-ayuda", marca: [18, 83] },
];

export interface Giro {
  nombre: string;
  secciones: string[];
  pasos: string[];
  producto: string;
  precio: string;
  opciones: [titulo: string, regla: string, detalle: string][];
  nota?: string;
}

// shortcut: anuncian lo que aún no llega a las tiendas; al publicar la versión con venta por peso, quitar el «Próxima actualización».
const NOTA_PESO =
  "Próxima actualización de la app: en lo que vendas por kilo o litro en fracciones, tu cliente escribirá cuánto quiere (en gramos o mililitros) o cuánto dinero va a gastar, y tú capturarás el precio por kilo o litro. Hoy se captura por cada paso: por cada 250 g, por ejemplo.";
const NOTA_METRO =
  "Próxima actualización de la app: tu cliente escribirá cuántos metros quiere, y en pasos menores de 1 m capturarás el precio por metro. Hoy se captura por cada paso: por cada 50 cm, por ejemplo.";

// Agrupa los giros de la app según cómo se arma su catálogo (carnicería y pescadería aún no son giros en la app). Precios solo de ejemplo.
export const GIROS: Giro[] = [
  { nombre: "Restaurante, comida rápida y snacks", secciones: ["Lo más pedido", "Platillos", "Bebidas", "Postres"],
    pasos: ["Crea tus secciones con lo más vendido primero.", "Crea los grupos de modificadores una sola vez y úsalos en varios platillos.", "Marca etiquetas como «Más vendido» o «Picante».", "Activa las notas del cliente para pedidos especiales.", "Las botanas o carnitas por peso se venden por «Kilo»."],
    producto: "Hamburguesa sencilla", precio: "$75", opciones: [["Grupo «Término»", "Mínimo 1, máximo 1", "Término medio · Bien cocida"], ["Grupo «Extras»", "Mínimo 0, máximo 4", "Queso +$12 · Tocino +$18"], ["Grupo «Quitar»", "Mínimo 0", "Sin cebolla · Sin jitomate"]] },
  { nombre: "Cafetería, helados y aguas", secciones: ["Cafés", "Bebidas frías", "Aguas frescas", "Helados"],
    pasos: ["Usa variantes para los tamaños.", "Pon los sabores como grupo de modificadores.", "Agrega venta cruzada: pan o postre con el café.", "El helado a granel se vende por «Litro»."],
    producto: "Agua fresca", precio: "desde $20", opciones: [["Variantes", "Hasta 10", "Chica $20 · Mediana $28 · Litro $40"], ["Grupo «Sabor»", "Mínimo 1, máximo 1", "Jamaica · Horchata · Limón"], ["Grupo «Azúcar»", "Mínimo 0, máximo 1", "Normal · Poca · Sin azúcar"]] },
  { nombre: "Panadería y pastelería", secciones: ["Pan del día", "Pasteles", "Por encargo"],
    pasos: ["Separa lo que entregas al momento de lo que es por encargo.", "En pasteles pon las horas de anticipación.", "Si necesitas un diseño, pide que adjunten la imagen."],
    producto: "Pastel personalizado", precio: "desde $380", opciones: [["Variantes", "Por tamaño", "10 · 20 · 30 personas"], ["Por encargo", "Horas de anticipación", "Ejemplo: 48 horas"], ["El cliente debe adjuntar", "Imagen o PDF", "«Diseño o foto de referencia»"], ["Precio por mayoreo", "Hasta 3 escalones", "Pan: desde 20 piezas, más barato"]] },
  { nombre: "Tortillería", secciones: ["Tortillas", "Masa", "Complementos"],
    pasos: ["Vende por «Kilo» y en pasos de medio kilo.", "Agrega mayoreo para taquerías y fondas.", "Ofrece salsas o queso como venta cruzada."],
    producto: "Tortilla de maíz", precio: "$24 el kilo", opciones: [["Se vende por «Kilo»", "De 0.5 en 0.5 kg", "Se pide medio kilo, 1 kg, 1.5 kg…"], ["Mayoreo", "Hasta 3 escalones", "Desde 5 kg, más barato"]], nota: NOTA_PESO },
  { nombre: "Carnicería y pollería", secciones: ["Res", "Cerdo", "Pollo", "Preparados y marinados"],
    pasos: ["Vende los cortes por «Kilo», en pasos de 250 g o menos.", "Pon el tipo de corte en un grupo de modificadores.", "Lo que va por pieza (pollo entero, paquete de chorizo) déjalo como «Pieza».", "Marca como agotado lo que se termine en el día."],
    producto: "Bistec de res", precio: "$180 el kilo", opciones: [["Se vende por «Kilo»", "De 0.25 en 0.25 kg", "250 g, 500 g, 750 g…"], ["Grupo «¿Cómo lo quieres?»", "Mínimo 1, máximo 1", "Delgado · Grueso · En trozos · Molido"], ["Extras por peso", "Déjalos en $0", "Un extra con precio se cobra en cada paso, no una sola vez"], ["Agotado por hoy", "Desde la lista", "Mañana vuelve a estar disponible"]], nota: NOTA_PESO },
  { nombre: "Pescadería y mariscos", secciones: ["Pescado entero", "Filetes", "Camarón y mariscos", "Preparados"],
    pasos: ["Vende por «Kilo», en pasos de 250 g.", "Di en la descripción si el peso es antes o después de limpiar, y si el camarón va con cabeza.", "Usa variantes para los tamaños.", "Cada mañana deja disponible solo lo que llegó fresco."],
    producto: "Camarón", precio: "$220 el kilo", opciones: [["Se vende por «Kilo»", "De 0.25 en 0.25 kg", "250 g, 500 g, 750 g…"], ["Variantes", "Por tamaño", "Chico · Mediano · Grande, cada uno con su precio"], ["Grupo «Preparación»", "Mínimo 1, máximo 1", "Con cabeza · Sin cabeza · Pelado"], ["Extras por peso", "Déjalos en $0", "Un extra con precio se cobra en cada paso"]], nota: NOTA_PESO },
  { nombre: "Abarrotes y supermercado", secciones: ["Frutas y verduras", "Lácteos", "Bebidas", "Limpieza"],
    pasos: ["Haz una sección por pasillo.", "Para granel elige «Kilo», «Metro» o «Litro».", "Pon inventario solo a lo que sí cuentas.", "Las bebidas alcohólicas solo se publican con autorización de Coco."],
    producto: "Jitomate", precio: "$32 el kilo", opciones: [["Se vende por «Kilo»", "De 0.25 en 0.25 kg", "El inventario se cuenta en porciones de 250 g"], ["Inventario", "Opcional", "Cuando se acaba, ya no se puede pedir"], ["Agotado por hoy", "Desde la lista", "Mañana vuelve a estar disponible"]], nota: NOTA_PESO },
  { nombre: "Farmacia", secciones: ["Cuidado personal", "Bebé", "Botiquín", "Vitaminas"],
    pasos: ["Publica solo productos de venta libre.", "No se pueden vender medicamentos que requieren receta ni sustancias controladas.", "Escribe en la descripción el contenido y la presentación."],
    producto: "Alcohol antiséptico", precio: "desde $22", opciones: [["Variantes", "Por presentación", "250 ml · 500 ml · 1 L"], ["Cantidad máxima por pedido", "Opcional", "Ejemplo: 3 piezas"]] },
  { nombre: "Ropa, calzado y joyería", secciones: ["Dama", "Caballero", "Niños", "Accesorios"],
    pasos: ["Usa una variante por cada talla y color.", "Ponle foto a las variantes de color.", "Lleva inventario por variante.", "Usa «Precio anterior» para mostrar ofertas."],
    producto: "Playera básica", precio: "$150", opciones: [["Variantes", "Hasta 10", "Chica azul · Mediana azul · Grande negra"], ["Inventario", "Por variante", "3 piezas · 5 piezas · agotada"], ["Más fotos", "Hasta 4", "Frente, espalda y detalle"]] },
  { nombre: "Papelería", secciones: ["Útiles escolares", "Oficina", "Impresiones y copias"],
    pasos: ["Separa los artículos de los servicios de impresión.", "En impresiones pide el archivo y cuenta la cantidad por página.", "Agrega mayoreo para escuelas y oficinas."],
    producto: "Impresión a color", precio: "$5 por hoja", opciones: [["El cliente debe adjuntar", "PDF o imagen", "«Documento a imprimir»"], ["Cómo se cuenta", "Por página", "Se cobra según las páginas del archivo"], ["Mayoreo", "Hasta 3 escalones", "Desde 50 hojas, $4"]] },
  { nombre: "Ferretería, pinturas y mejoras del hogar", secciones: ["Herramientas", "Plomería", "Electricidad", "Pinturas"],
    pasos: ["Haz secciones por oficio.", "Usa variantes para medidas y colores.", "Cable y manguera se venden por «Metro».", "Agrega mayoreo para contratistas."],
    producto: "Cable calibre 12", precio: "$14 el metro", opciones: [["Se vende por «Metro»", "De 1 en 1 m", "Se piden metros completos"], ["Variantes", "Por color", "Rojo · Negro · Verde"], ["Mayoreo", "Hasta 3 escalones", "Desde 50 m, más barato"]], nota: NOTA_METRO },
  { nombre: "Regalos y florería", secciones: ["Ramos", "Arreglos", "Globos", "Fechas especiales"],
    pasos: ["Muestra cada arreglo con su foto real.", "Lo que armas al momento, ponlo como producto; lo demás, por encargo.", "Deja que escriban una dedicatoria en las notas."],
    producto: "Ramo de rosas", precio: "desde $250", opciones: [["Variantes", "Por tamaño", "12 · 24 · 50 rosas"], ["Grupo «Agrega»", "Mínimo 0", "Peluche +$120 · Chocolates +$90"], ["Instrucciones especiales", "Activadas", "«Escribe tu dedicatoria»"]] },
  { nombre: "Telas y mercería", secciones: ["Telas", "Hilos y estambres", "Listones", "Botones y cierres"],
    pasos: ["Las telas y listones se venden por «Metro».", "Usa variantes para los colores, con su foto."],
    producto: "Popelina", precio: "$70 el metro", opciones: [["Se vende por «Metro»", "De 0.5 en 0.5 m", "Se pide 50 cm, 1 m, 1.5 m…"], ["Variantes", "Por color", "Blanco · Azul · Rojo"]], nota: NOTA_METRO },
  { nombre: "Muebles, electrodomésticos y tiendas en general", secciones: ["Sala", "Cocina", "Electrónica", "Ofertas"],
    pasos: ["Escribe medidas, material y garantía en la descripción.", "Sube varias fotos de cada artículo.", "Lo que mandas a hacer, ponlo por encargo."],
    producto: "Mesa de centro", precio: "$1,200", opciones: [["Variantes", "Por acabado", "Natural · Nogal"], ["Más fotos", "Hasta 4", "De lado, de arriba y el detalle"], ["Por encargo", "Horas de anticipación", "Ejemplo: 72 horas"]] },
  { nombre: "Mascotas", secciones: ["Alimento", "Premios", "Higiene", "Accesorios"],
    pasos: ["Separa por perro, gato y otros.", "El alimento a granel se vende por «Kilo».", "Los bultos van como variantes."],
    producto: "Croquetas para perro", precio: "$45 el kilo", opciones: [["Se vende por «Kilo»", "De 0.5 en 0.5 kg", "Se pide medio kilo, 1 kg, 1.5 kg…"], ["Venta cruzada", "Sugerida", "Premios o juguetes"]], nota: NOTA_PESO },
  { nombre: "Belleza y barbería", secciones: ["Cortes", "Color", "Uñas"],
    pasos: ["Al registrar, elige «Doy servicios con cita».", "Pon cuántos minutos dura cada servicio.", "Define cuántas citas atiendes a la vez.", "Si te dejan plantado, pide apartado."],
    producto: "Corte de cabello", precio: "$120", opciones: [["Servicio con cita", "Duración", "30 minutos"], ["Precio aproximado", "Para color o mechas", "Pones el final al terminar"], ["Apartado", "Opcional", "El cliente aparta por transferencia"]] },
  { nombre: "Salud y bienestar", secciones: ["Consultas", "Terapias", "Paquetes"],
    pasos: ["Crea cada consulta como servicio con su duración.", "Explica en la descripción qué incluye y qué debe traer el paciente.", "No pidas datos de salud en las notas si no son necesarios."],
    producto: "Masaje relajante", precio: "$300", opciones: [["Servicio con cita", "Duración", "60 minutos"], ["Citas a la vez", "Según tus camillas", "Ejemplo: 1"], ["Apartado", "Opcional", "Para asegurar la hora"]] },
  { nombre: "Reparaciones, talleres y lavado de autos", secciones: ["Revisión", "Reparaciones", "Mantenimiento", "Lavado"],
    pasos: ["Usa «Precio aproximado» cuando depende de la falla.", "Pide una foto del problema.", "Indica si vas a domicilio o el cliente va a tu taller."],
    producto: "Revisión de lavadora", precio: "$150 aprox.", opciones: [["Servicio con cita", "Duración", "45 minutos"], ["Precio aproximado", "Activado", "El precio final lo pones al terminar"], ["El cliente debe adjuntar", "Opcional", "«Foto de la falla»"]] },
  { nombre: "Clases, asesoría y otros servicios", secciones: ["Clases individuales", "Grupales", "Asesorías"],
    pasos: ["Crea cada clase o asesoría como servicio.", "En grupos, sube «Citas a la vez» al número de lugares.", "Escribe qué material debe llevar."],
    producto: "Clase de guitarra", precio: "$150", opciones: [["Servicio con cita", "Duración", "60 minutos"], ["Citas a la vez", "Lugares", "Ejemplo: 4"], ["Apartado", "Opcional", "Para que no falten"]] },
];
