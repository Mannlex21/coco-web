// Textos de /guia. Los nombres de botones son los de las apps: si cambian allá, cambiar aquí.
export interface Paso {
  titulo: string;
  texto: string;
  consejo: string;
  img: string;
  /** Punto que marca dónde tocar, en % de la captura. */
  marca: [number, number];
  enlace?: { href: string; texto: string };
  /** Vista de tablet o computadora: su captura y marca, y el texto solo si el camino cambia. Sin esto se muestra la del celular. */
  web?: { img: string; marca: [number, number]; texto?: string };
}

export const PASOS_NEGOCIO: Paso[] = [
  { titulo: "Crea tu cuenta", texto: "Abre Coco Negocios, toca «Regístrate» y llena tu nombre, celular, correo y contraseña. También puedes entrar con Google.", consejo: "La contraseña lleva 8 caracteres o más, con mayúscula, minúscula y número.", img: "neg-cuenta", marca: [50, 77], web: { img: "w-neg-cuenta", marca: [72, 71], texto: "Entra a coco.mannlex21.dev/store/business, toca «Regístrate» y llena tu nombre, celular, correo y contraseña. También puedes entrar con Google." } },
  { titulo: "Registra tu negocio", texto: "Pon el nombre, el giro, la dirección y una reseña corta. En «Tipo de negocio» elige «Vendo productos», «Doy servicios con cita» o los dos. Si ya tienes un negocio, en Perfil toca «Registrar otro negocio».", consejo: "Elige bien el giro: así te encuentran tus clientes.", img: "neg-registro", marca: [45, 34], enlace: { href: "/guia/negocios/menu", texto: "Cómo armar el menú de tu giro" }, web: { img: "w-neg-registro", marca: [65, 66] } },
  { titulo: "Espera la aprobación de Coco", texto: "Un administrador revisa tu negocio. Mientras tanto verás «En revisión»: ya puedes subir tu catálogo, horario y zonas, pero tus clientes no te ven y no puedes abrir. Cuando lo aprueben te llega el aviso «Negocio aprobado» y en Perfil dirá «Negocio activo».", consejo: "No esperes para armar tu catálogo: así abres el mismo día que te aprueben.", img: "neg-registro", marca: [44, 15], web: { img: "w-neg-aprobacion", marca: [23, 19] } },
  { titulo: "Sube portada y logo", texto: "En la información del negocio toca la portada o el logo, elige la foto y guarda.", consejo: "La portada es horizontal y el logo cuadrado.", img: "neg-portada", marca: [42, 30], enlace: { href: "/guia/negocios/fotos", texto: "Medidas y consejos de fotos" }, web: { img: "w-neg-portada", marca: [65, 46], texto: "En «Perfil» toca el nombre de tu negocio y, en la pestaña «Información», toca la portada o el logo, elige la foto y guarda." } },
  { titulo: "Crea una sección", texto: "En Catálogo, pestaña «Secciones», toca «Nueva Sección», escribe su nombre (por ejemplo «Bebidas») y toca «Guardar Cambios». Es el título que agrupa tus productos.", consejo: "Pon primero lo que más vendes.", img: "neg-seccion", marca: [67, 84], web: { img: "w-neg-seccion", marca: [50, 85] } },
  { titulo: "Agrega un producto", texto: "En la pestaña «Productos» toca «Nuevo Producto». Pon nombre, foto, precio y descripción, y toca «Guardar cambios».", consejo: "Recién guardado es un borrador: falta ponerlo en una sección.", img: "neg-producto", marca: [50, 91], enlace: { href: "/guia/negocios/fotos", texto: "¿Qué foto subo?" }, web: { img: "w-neg-producto", marca: [50, 93] } },
  { titulo: "Pon el producto en su sección", texto: "En «Secciones» toca los tres puntos ⋮ de tu sección → «Editar Sección». Toca «Agregar» → «Agregar existente», marca tus productos, toca «Guardar cambios» y después «Guardar Cambios» en la sección.", consejo: "Con «Crear nuevo» haces el producto desde la sección y queda dentro; no olvides guardar también la sección.", img: "neg-agregar", marca: [50, 48], enlace: { href: "/guia/negocios/menu", texto: "Ejemplo completo para tu giro" }, web: { img: "w-neg-agregar", marca: [81, 70] } },
  { titulo: "Pon tu horario", texto: "En Horarios marca tus días y horas, y activa «Abrir y cerrar automáticamente».", consejo: "El día que no abras, déjalo cerrado.", img: "neg-horario", marca: [87, 18], web: { img: "w-neg-horario", marca: [89, 30], texto: "En «Perfil» toca el nombre de tu negocio y entra a la pestaña «Horarios». Marca tus días y horas, y activa «Abrir y cerrar automáticamente»." } },
  { titulo: "Elige tus zonas y el envío", texto: "En «Zonas que atiendes» toca «Agregar zonas». El costo de envío se pone en la información del negocio.", consejo: "Empieza cerca; puedes agregar más zonas después.", img: "neg-zonas", marca: [50, 92], web: { img: "w-neg-zonas", marca: [65, 96], texto: "En «Perfil» toca tu negocio, entra a la pestaña «Zonas» y toca «Agregar zonas». El costo de envío se pone en la pestaña «Información»." } },
  { titulo: "Abre tu negocio", texto: "En Inicio, enciende el interruptor de «Estado del negocio».", consejo: "Solo recibes pedidos cuando dice «Abierto».", img: "neg-abrir", marca: [87, 19], web: { img: "w-neg-abrir", marca: [30, 17] } },
  { titulo: "Acepta un pedido", texto: "Cuando suene el aviso, abre el pedido, revisa qué pidieron y toca «Aceptar pedido».", consejo: "Tienes 10 minutos para responder.", img: "neg-aceptar", marca: [57, 93], web: { img: "w-neg-aceptar", marca: [58, 95] } },
  { titulo: "Elige quién reparte", texto: "Lo entregas tú, se lo asignas a tu repartidor o lo anuncias a repartidores independientes.", consejo: "Puedes decidirlo distinto en cada pedido.", img: "neg-reparto", marca: [50, 60], web: { img: "w-neg-reparto", marca: [50, 68] } },
];

export const PASOS_REPARTIDOR: Paso[] = [
  { titulo: "Crea tu cuenta", texto: "Abre Coco Repartidor, toca «Regístrate» y llena tus datos. También puedes entrar con Google.", consejo: "Coco revisa y aprueba tu cuenta antes de que puedas repartir.", img: "rep-cuenta", marca: [50, 77], web: { img: "w-rep-cuenta", marca: [72, 71], texto: "Entra a coco.mannlex21.dev/store/driver, toca «Regístrate» y llena tus datos. También puedes entrar con Google." } },
  { titulo: "Registra tu vehículo", texto: "Elige el tipo (bicicleta, moto, auto, camioneta, van o camión) y toca «Guardar vehículo».", consejo: "Necesitas al menos un vehículo registrado.", img: "rep-vehiculo", marca: [50, 93], web: { img: "w-rep-vehiculo", marca: [65, 96], texto: "En «Perfil» toca «Mis vehículos» y agrega uno: elige el tipo (bicicleta, moto, auto, camioneta, van o camión) y toca «Guardar vehículo»." } },
  { titulo: "Elige tus zonas", texto: "En «Zonas donde trabajas» toca «Agregar zonas».", consejo: "Como independiente solo te llegan pedidos de esas zonas.", img: "rep-zonas", marca: [50, 92], web: { img: "w-rep-zonas", marca: [65, 96], texto: "En «Perfil» toca «Zonas donde trabajas» y después «Agregar zonas»." } },
  { titulo: "Conéctate", texto: "En Inicio enciende el interruptor. Cuando dice «En línea» ya puedes recibir ofertas.", consejo: "Deja activados los avisos y el volumen de tu celular.", img: "rep-linea", marca: [85, 19], web: { img: "w-rep-linea", marca: [31, 42] } },
  { titulo: "Acepta una oferta", texto: "Revisa dónde recoges, a dónde va y cuánto ganas. Si te conviene, toca «Aceptar pedido».", consejo: "La oferta dura poco: mira el reloj del botón.", img: "rep-oferta", marca: [55, 94] },
  { titulo: "Recoge y entrega", texto: "En el negocio toca «Confirmar recolección». Al entregar, pide al cliente su PIN.", consejo: "Sin el PIN no se cierra la entrega.", img: "rep-recoger", marca: [57, 93] },
  { titulo: "Entrega el efectivo", texto: "En Historial revisa «Efectivo por entregar» y, cuando pagues al negocio, toca «Ya entregué el efectivo».", consejo: "El negocio confirma que lo recibió.", img: "rep-efectivo", marca: [68, 90], web: { img: "w-rep-efectivo", marca: [62, 91] } },
  { titulo: "Únete a un negocio", texto: "En «Mi código» toca «Generar código» y dáselo al dueño. Después acepta su invitación.", consejo: "El código sirve una sola vez y vence en 24 horas.", img: "rep-codigo", marca: [50, 44], web: { img: "w-rep-codigo", marca: [65, 96], texto: "En «Perfil» toca «Mis negocios y mi código», luego «Mi código» y «Generar código», y dáselo al dueño. Después acepta su invitación." } },
  { titulo: "Pide ayuda", texto: "En Perfil baja hasta «Ayuda y soporte», o escríbenos por WhatsApp al 323 100 0781.", consejo: "Cuéntanos qué pantalla ves; una captura ayuda mucho.", img: "rep-ayuda", marca: [18, 83], web: { img: "w-rep-ayuda", marca: [20, 61], texto: "En «Perfil», en el menú de la izquierda, baja hasta «Ayuda y soporte», o escríbenos por WhatsApp al 323 100 0781." } },
];

/** Grupo de modificadores: opciones como «Queso +$12» (sin precio = gratis). */
interface Grupo {
  nombre: string;
  min: number;
  max: number;
  opciones: string[];
}

export interface Giro {
  nombre: string;
  /** Se agenda con cita en vez de pedirse. */
  servicio?: boolean;
  secciones: string[];
  seccion: string;
  producto: string;
  descripcion: string;
  /** Lo que se teclea en el campo de precio, sin signo. */
  precio: string;
  /** Venta por peso o medida: unidad, paso tecleado, cómo se lee ese paso y su equivalencia. */
  venta?: { por: "Kilo" | "Metro" | "Litro"; paso: string; porcion: string; equivale: string };
  variantes?: [nombre: string, precio: string][];
  grupos?: Grupo[];
  mayoreo?: [desde: string, precio: string, explica: string];
  encargo?: string;
  adjunto?: { pide: string; cuenta: "La elige el cliente" | "Por archivo (fotos)" | "Por página (documentos)" };
  minutos?: string;
  aproximado?: boolean;
  apartado?: string;
  inventario?: string;
  etiqueta?: string;
  notas?: boolean;
  maximo?: string;
  cruzada?: string;
  consejos: string[];
  nota?: string;
}

// shortcut: anuncian lo que aún no llega a las tiendas; al publicar la versión con venta por peso, cambiar los pasos al precio por kilo y quitar estas notas.
const NOTA_PESO =
  "Próxima actualización de la app: en lo que vendas por kilo o litro en fracciones, en el precio escribirás el del kilo o litro completo (no el de cada porción), y tu cliente escribirá cuánto quiere o cuánto dinero va a gastar.";
const NOTA_METRO =
  "Próxima actualización de la app: tu cliente escribirá cuántos metros quiere, y en lo que vendas en pasos menores de 1 m escribirás el precio del metro completo.";

const marca = (x: string) => `«${x}»`;

/** La receta completa del ejemplo, en el orden en que se toca la app. */
export function pasosMenu(g: Giro): string[] {
  const cosa = g.servicio ? "servicio" : "producto";
  const Cosa = g.servicio ? "Servicio" : "Producto";
  const pestana = g.servicio ? "Servicios" : "Productos";
  const pasos = [
    `En ${marca("Catálogo")}, pestaña ${marca("Secciones")}, toca ${marca("Nueva Sección")}. En ${marca("Nombre de la sección")} escribe ${marca(g.seccion)} y toca ${marca("Guardar Cambios")}.`,
    `Cambia a la pestaña ${marca(pestana)} y toca ${marca(`Nuevo ${Cosa}`)}.`,
    `En ${marca(g.servicio ? "Nombre del servicio" : "Nombre del artículo")} escribe ${marca(g.producto)}. Sube su foto, y en ${marca("Descripción")} escribe: ${marca(g.descripcion)}.`,
  ];
  if (g.aproximado)
    pasos.push(`Enciende ${marca("Precio aproximado")} en las opciones y en ${marca("Precio aproximado (MXN)")} escribe ${marca(g.precio)}. El precio final lo pones al terminar.`);
  else if (g.venta && g.venta.porcion !== "1 kg" && g.venta.porcion !== "1 m" && g.venta.porcion !== "1 l")
    pasos.push(`En ${marca(`Precio por ${g.venta.porcion} (MXN)`)} escribe ${marca(g.precio)}. Es el precio de cada ${g.venta.porcion}: ${g.venta.equivale}.`);
  else if (g.venta) pasos.push(`En ${marca(`Precio por ${g.venta.porcion} (MXN)`)} escribe ${marca(g.precio)}.`);
  else pasos.push(`En ${marca("Precio (MXN)")} escribe ${marca(g.precio)}.${g.variantes ? " Es el precio que usa una variante sin precio propio." : ""}`);

  const conOpciones = g.venta || g.aproximado || g.mayoreo || g.encargo || g.adjunto || g.variantes || g.grupos || g.inventario || g.maximo || g.notas || g.etiqueta;
  if (conOpciones)
    pasos.push(
      g.servicio
        ? `Lo demás está debajo, en ${marca("Opciones")}: toca lo que quieras llenar y después ${marca("Listo")}.`
        : `Lo demás está debajo, en ${marca("Recomendado para tu giro")} y ${marca("Más opciones")} (toca ${marca("Ver … opciones más")} si no lo ves). Toca lo que quieras llenar y después ${marca("Listo")}.`,
    );
  if (g.venta)
    pasos.push(`Toca ${marca("Venta por peso o medida")}. En ${marca("Se vende por")} elige ${marca(g.venta.por)}, en ${marca("Se pide de … en …")} escribe ${marca(g.venta.paso)} (o sea, de ${g.venta.porcion} en ${g.venta.porcion}) y toca ${marca("Listo")}. El precio de arriba pasa a ser ${marca(`Precio por ${g.venta.porcion} (MXN)`)}.`);
  if (g.minutos) pasos.push(`En ${marca("Tiempo máximo de ejecución (minutos)")} escribe ${marca(g.minutos)}. Con eso la app aparta el horario.`);
  if (g.variantes)
    pasos.push(
      `En ${marca("Tamaños o variantes")} toca ${marca("Agregar")} (para las siguientes, ${marca("Nueva variante")}). Escribe el nombre y su precio, y toca ${marca("Crear variante")}. Haz una por cada una: ${g.variantes.map(([n, p]) => `${marca(n)} $${p}`).join(", ")}.${g.inventario ? ` En ${marca("Inventario")} de cada variante escribe cuántas tienes.` : ""}`,
    );
  for (const gr of g.grupos ?? [])
    pasos.push(
      `En ${marca("Extras y modificadores")} toca ${marca("Agregar")} y luego ${marca("Crear nuevo")}. En ${marca("Nombre que ve el cliente")} escribe ${marca(gr.nombre)}. En ${marca("Opciones del grupo")} toca ${marca("Agregar")} → ${marca("Crear nuevo")} por cada opción (${gr.opciones.map(marca).join(", ")}); el precio va en ${marca("Precio extra (MXN, 0 = gratis)")} y se guarda con ${marca("Crear modificador")}. ${gr.min > 0 ? `En ${marca("¿Es obligatorio elegir?")} marca ${marca("Sí")}, pon ${marca("Tiene que elegir al menos")} ${gr.min}` : `En ${marca("¿Es obligatorio elegir?")} deja ${marca("No")}`} y ${marca("Puede elegir hasta")} ${gr.max}. Toca ${marca("Guardar cambios")}.`,
    );
  if (g.mayoreo) {
    const [desde, precio, explica] = g.mayoreo;
    pasos.push(
      `En ${marca("Precio por mayoreo")} toca ${marca("+ Agregar precio por mayoreo")}. En ${marca(g.venta ? `Desde (veces ${g.venta.porcion})` : "Desde (piezas)")} escribe ${marca(desde)} y en ${marca(g.venta ? `Precio por ${g.venta.porcion}` : "Precio c/u")} escribe ${marca(precio)}. ${explica}.`,
    );
  }
  if (g.encargo) pasos.push(`En ${marca("Por encargo")}, en ${marca("Horas de anticipación")}, escribe ${marca(g.encargo)}. El cliente elige fecha y hora al pedir.`);
  if (g.adjunto)
    pasos.push(
      `En ${marca("Archivo del cliente")}, en ${marca("El cliente debe adjuntar")}, elige ${marca("Un archivo (PDF o imagen)")}. En ${marca("¿Qué le pides?")} escribe ${marca(g.adjunto.pide)}, en ${marca("¿Es obligatorio?")} elige ${marca("Sí")} y en ${marca("¿Cómo se cuenta la cantidad?")} elige ${marca(g.adjunto.cuenta)}.`,
    );
  if (g.inventario && !g.variantes) pasos.push(`En ${marca("Inventario")} escribe ${marca(g.inventario)}. Baja solo con cada venta; en cero ya no se puede pedir.`);
  if (g.maximo) pasos.push(`En ${marca(g.servicio ? "Máximo por cita" : "Máximo por pedido")} escribe ${marca(g.maximo)}.`);
  if (g.notas) pasos.push(`Enciende ${marca("Notas del cliente")} para que el cliente te deje una nota.`);
  if (g.etiqueta) pasos.push(`En ${marca("Etiquetas")} elige ${marca(g.etiqueta)}.`);

  pasos.push(`Toca ${marca("Guardar cambios")}. Todavía es un borrador: tus clientes no lo ven hasta que esté en una sección.`);
  pasos.push(
    `Vuelve a la pestaña ${marca("Secciones")}, toca los tres puntos ⋮ de ${marca(g.seccion)} → ${marca("Editar Sección")}. Toca ${marca("Agregar")} → ${marca("Agregar existente")}, marca ${marca(g.producto)}, toca ${marca("Guardar cambios (1)")} y después ${marca("Guardar Cambios")} en la sección.`,
  );
  if (g.cruzada)
    pasos.push(
      `Opcional: en la pestaña ${marca("Ventas Cruzadas")} elige ${marca(g.producto)}, toca ${marca("Nuevo grupo")}, nómbralo ${marca("¿Algo más?")}, en ${marca("Productos sugeridos")} toca ${marca("Agregar")} y elige ${g.cruzada}. Toca ${marca("Guardar cambios")}.`,
    );
  if (g.apartado)
    pasos.push(
      `Opcional: en ${marca("Perfil")} toca tu negocio → ${marca("Información del negocio")} → ${marca("Apartado y anticipos")}, enciende ${marca("Pedir apartado")} y en ${marca("Apartado máximo por cita (MXN)")} escribe ${marca(g.apartado)} y toca ${marca("Guardar")}. El cliente te lo transfiere y tú confirmas que llegó.`,
    );
  pasos.push(`Toca el ojo de arriba (vista previa) y revisa que tu ${cosa} se vea como quieres.`);
  return pasos;
}

// Agrupa los giros de la app según cómo se arma su catálogo (carnicería y pescadería aún no son giros en la app). Precios solo de ejemplo.
export const GIROS: Giro[] = [
  { nombre: "Restaurante, comida rápida y snacks", secciones: ["Hamburguesas", "Platillos", "Bebidas", "Postres"], seccion: "Hamburguesas",
    producto: "Hamburguesa sencilla", descripcion: "Carne de res de 120 g, lechuga, jitomate, cebolla y aderezo.", precio: "75",
    grupos: [{ nombre: "Término de la carne", min: 1, max: 1, opciones: ["Término medio", "Bien cocida"] }, { nombre: "Extras", min: 0, max: 4, opciones: ["Queso +$12", "Tocino +$18"] }, { nombre: "Quitar ingredientes", min: 0, max: 3, opciones: ["Sin cebolla", "Sin jitomate", "Sin aderezo"] }],
    notas: true, etiqueta: "Más vendido", cruzada: "tus papas o refrescos",
    consejos: ["Crea cada grupo de modificadores una sola vez: en el siguiente platillo elige «Agregar existente».", "Las botanas o carnitas por peso se hacen como el ejemplo de Carnicería."] },
  { nombre: "Cafetería, helados y aguas", secciones: ["Cafés", "Bebidas frías", "Aguas frescas", "Helados"], seccion: "Aguas frescas",
    producto: "Agua fresca", descripcion: "Hecha en el día con fruta natural.", precio: "20",
    variantes: [["Chica", "20"], ["Mediana", "28"], ["Litro", "40"]],
    grupos: [{ nombre: "Sabor", min: 1, max: 1, opciones: ["Jamaica", "Horchata", "Limón"] }, { nombre: "Azúcar", min: 0, max: 1, opciones: ["Poca azúcar", "Sin azúcar"] }],
    cruzada: "un pan o postre",
    consejos: ["Los tamaños van como variantes; los sabores, como modificadores. Así no repites el producto por sabor.", "El helado a granel se vende por «Litro»."] },
  { nombre: "Panadería y pastelería", secciones: ["Pan del día", "Pasteles", "Por encargo"], seccion: "Por encargo",
    producto: "Pastel personalizado", descripcion: "Pan de vainilla o chocolate con el diseño que nos mandes.", precio: "380",
    variantes: [["10 personas", "380"], ["20 personas", "620"], ["30 personas", "850"]], encargo: "48",
    adjunto: { pide: "Diseño o foto de referencia", cuenta: "La elige el cliente" }, notas: true,
    consejos: ["El pan del día no lleva horas de anticipación: se entrega al momento.", "Para pan por docena usa el mayoreo, como en el ejemplo de Papelería."] },
  { nombre: "Tortillería", secciones: ["Tortillas", "Masa", "Complementos"], seccion: "Tortillas",
    producto: "Tortilla de maíz", descripcion: "Recién hecha, de maíz nixtamalizado.", precio: "12",
    venta: { por: "Kilo", paso: "0.5", porcion: "500 g", equivale: "$24 el kilo" },
    mayoreo: ["10", "11", "Desde 5 kg, cada medio kilo baja a $11"], cruzada: "salsa o queso",
    consejos: ["La masa se hace igual: otro producto por «Kilo»."], nota: NOTA_PESO },
  { nombre: "Carnicería y pollería", secciones: ["Res", "Cerdo", "Pollo", "Preparados y marinados"], seccion: "Res",
    producto: "Bistec de res", descripcion: "Corte del día. Se pide por peso.", precio: "45",
    venta: { por: "Kilo", paso: "0.25", porcion: "250 g", equivale: "$180 el kilo" },
    grupos: [{ nombre: "¿Cómo lo quieres?", min: 1, max: 1, opciones: ["Delgado", "Grueso", "En trozos", "Molido"] }], notas: true,
    consejos: ["Deja los modificadores de productos por peso en $0: un extra con precio se cobra en cada porción, no una sola vez.", "Lo que va por pieza (pollo entero, paquete de chorizo) no lleva «Se vende por»: déjalo como «Pieza».", "Cuando se acabe: pestaña «Productos», toca el producto → «Agotado por hoy». Mañana vuelve solo."], nota: NOTA_PESO },
  { nombre: "Pescadería y mariscos", secciones: ["Pescado entero", "Filetes", "Camarón y mariscos", "Preparados"], seccion: "Camarón y mariscos",
    producto: "Camarón mediano", descripcion: "Fresco del día, con cabeza. El peso es antes de limpiar.", precio: "55",
    venta: { por: "Kilo", paso: "0.25", porcion: "250 g", equivale: "$220 el kilo" },
    grupos: [{ nombre: "Preparación", min: 1, max: 1, opciones: ["Con cabeza", "Sin cabeza", "Pelado"] }], notas: true,
    consejos: ["Haz un producto por tamaño (chico, mediano, grande): cada uno con su precio por peso.", "Di en la descripción si el peso es antes o después de limpiar.", "Cada mañana deja disponible solo lo que llegó: toca el producto → «Agotado por hoy» en lo demás."], nota: NOTA_PESO },
  { nombre: "Abarrotes y supermercado", secciones: ["Frutas y verduras", "Lácteos", "Bebidas", "Limpieza"], seccion: "Frutas y verduras",
    producto: "Jitomate", descripcion: "Jitomate saladet. Se pide por peso.", precio: "8",
    venta: { por: "Kilo", paso: "0.25", porcion: "250 g", equivale: "$32 el kilo" }, inventario: "40",
    consejos: ["El inventario se cuenta en porciones: 40 porciones de 250 g son 10 kg.", "Lo que va por pieza (una lata, un refresco) no lleva «Se vende por».", "Las bebidas alcohólicas solo se publican con autorización de Coco."], nota: NOTA_PESO },
  { nombre: "Farmacia", secciones: ["Cuidado personal", "Bebé", "Botiquín", "Vitaminas"], seccion: "Botiquín",
    producto: "Alcohol antiséptico", descripcion: "Alcohol etílico al 70 %.", precio: "22",
    variantes: [["250 ml", "22"], ["500 ml", "35"], ["1 L", "60"]], maximo: "3",
    consejos: ["Publica solo productos de venta libre.", "No se pueden vender medicamentos que requieren receta ni sustancias controladas."] },
  { nombre: "Ropa, calzado y joyería", secciones: ["Dama", "Caballero", "Niños", "Accesorios"], seccion: "Caballero",
    producto: "Playera básica", descripcion: "100 % algodón, cuello redondo.", precio: "150",
    variantes: [["Chica azul", "150"], ["Mediana azul", "150"], ["Grande negra", "160"]], inventario: "por variante",
    consejos: ["Máximo 10 variantes por producto: una por cada talla y color.", "Ponle su foto a cada color.", "Para anunciar una oferta, en el producto toca «Precio anterior» y escribe el precio de antes."] },
  { nombre: "Papelería", secciones: ["Útiles escolares", "Oficina", "Impresiones y copias"], seccion: "Impresiones y copias",
    producto: "Impresión a color", descripcion: "Hoja carta a color. Se cobra por página.", precio: "5",
    adjunto: { pide: "Documento a imprimir", cuenta: "Por página (documentos)" },
    mayoreo: ["50", "4", "Desde 50 hojas, cada una queda en $4"],
    consejos: ["Los útiles (cuadernos, plumas) son productos normales, solo con precio y foto."] },
  { nombre: "Ferretería, pinturas y mejoras del hogar", secciones: ["Herramientas", "Plomería", "Electricidad", "Pinturas"], seccion: "Electricidad",
    producto: "Cable calibre 12", descripcion: "Cable de cobre. Se pide por metro completo.", precio: "14",
    venta: { por: "Metro", paso: "1", porcion: "1 m", equivale: "$14 el metro" },
    variantes: [["Rojo", "14"], ["Negro", "14"], ["Verde", "14"]],
    consejos: ["Las medidas y colores de una misma cosa van como variantes, no como productos distintos.", "Para contratistas agrega mayoreo, como en el ejemplo de Papelería."], nota: NOTA_METRO },
  { nombre: "Regalos y florería", secciones: ["Ramos", "Arreglos", "Globos", "Fechas especiales"], seccion: "Ramos",
    producto: "Ramo de rosas", descripcion: "Rosas frescas envueltas, con tarjeta.", precio: "250",
    variantes: [["12 rosas", "250"], ["24 rosas", "450"], ["50 rosas", "850"]],
    grupos: [{ nombre: "Agrega a tu regalo", min: 0, max: 2, opciones: ["Peluche +$120", "Chocolates +$90"] }], notas: true,
    consejos: ["Pon en la descripción que escriban la dedicatoria en las instrucciones.", "Lo que no puedas armar al momento, ponlo por encargo, como en Panadería."] },
  { nombre: "Telas y mercería", secciones: ["Telas", "Hilos y estambres", "Listones", "Botones y cierres"], seccion: "Telas",
    producto: "Popelina", descripcion: "Ancho de 1.5 m. Se pide por medio metro.", precio: "35",
    venta: { por: "Metro", paso: "0.5", porcion: "50 cm", equivale: "$70 el metro" },
    variantes: [["Blanco", "35"], ["Azul", "35"], ["Rojo", "35"]],
    consejos: ["Sube la foto de cada color en su variante."], nota: NOTA_METRO },
  { nombre: "Muebles, electrodomésticos y tiendas en general", secciones: ["Sala", "Cocina", "Electrónica", "Ofertas"], seccion: "Sala",
    producto: "Mesa de centro", descripcion: "Madera de pino, 90 × 50 × 45 cm. Garantía de 6 meses.", precio: "1200",
    variantes: [["Natural", "1200"], ["Nogal", "1350"]], encargo: "72",
    consejos: ["Escribe siempre medidas, material y garantía.", "En «Más fotos (hasta 4)» sube de lado, de arriba y el detalle.", "Si lo tienes en existencia, no pongas horas de anticipación."] },
  { nombre: "Mascotas", secciones: ["Alimento", "Premios", "Higiene", "Accesorios"], seccion: "Alimento",
    producto: "Croquetas para perro a granel", descripcion: "Para perro adulto. Se pide desde medio kilo.", precio: "23",
    venta: { por: "Kilo", paso: "0.5", porcion: "500 g", equivale: "$46 el kilo" }, cruzada: "premios o juguetes",
    consejos: ["Los bultos cerrados son productos por pieza: usa variantes para los tamaños."], nota: NOTA_PESO },
  { nombre: "Belleza y barbería", servicio: true, secciones: ["Cortes", "Color", "Uñas"], seccion: "Cortes",
    producto: "Corte de cabello", descripcion: "Incluye lavado y peinado.", precio: "120", minutos: "30", apartado: "50",
    consejos: ["En color o mechas usa «Precio aproximado», como en el ejemplo de Reparaciones."] },
  { nombre: "Salud y bienestar", servicio: true, secciones: ["Consultas", "Terapias", "Paquetes"], seccion: "Terapias",
    producto: "Masaje relajante", descripcion: "Masaje de cuerpo completo. Trae ropa cómoda.", precio: "300", minutos: "60", apartado: "100",
    consejos: ["Explica en la descripción qué incluye y qué debe traer la persona."] },
  { nombre: "Reparaciones, talleres y lavado de autos", servicio: true, secciones: ["Revisión", "Reparaciones", "Mantenimiento", "Lavado"], seccion: "Revisión",
    producto: "Revisión de lavadora", descripcion: "Revisamos la falla y te damos el precio antes de reparar.", precio: "150", aproximado: true, minutos: "45",
    consejos: ["Si necesitas foto de la falla, pídela por WhatsApp desde la cita: en servicios el cliente no adjunta archivos.", "Di en la descripción si vas a domicilio o el cliente va a tu taller."] },
  { nombre: "Clases, asesoría y otros servicios", servicio: true, secciones: ["Clases individuales", "Grupales", "Asesorías"], seccion: "Clases individuales",
    producto: "Clase de guitarra", descripcion: "Clase de una hora. Trae tu guitarra.", precio: "150", minutos: "60", apartado: "50",
    consejos: ["En grupos, sube «Citas a la vez» al número de lugares (Perfil → tu negocio → Información del negocio)."] },
];
