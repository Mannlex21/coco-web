export interface LegalSection { heading: string; body: string }
export interface LegalDoc { title: string; intro?: string; sections: LegalSection[] }

// Textos base tomados de la app (shared/screens/legalTexts.ts), ampliados para las tres apps. Revisar con un abogado.
export const PRIVACY: LegalDoc = {
  title: "Política de Privacidad",
  intro:
    "Esta política aplica a las aplicaciones Coco (clientes), Coco Negocios y Coco Repartidor, y a este sitio. Coco conecta negocios locales con clientes y repartidores.",
  sections: [
    {
      heading: "1. Qué datos recopilamos",
      body:
        "Todos los usuarios: nombre, correo, teléfono, foto de perfil, un identificador de cuenta y un identificador del dispositivo para enviarte notificaciones.\n" +
        "Clientes: direcciones de entrega, la ubicación del teléfono cuando eliges «usar mi ubicación» para llenar una dirección (solo con la app abierta), tus pedidos, notas y negocios favoritos.\n" +
        "Negocios: datos del negocio (nombre, dirección, horarios, catálogo, imágenes), los pedidos que recibes y su historial.\n" +
        "Repartidores: tu disponibilidad (En línea), vehículos, zonas donde trabajas, los negocios con los que estás vinculado y los pedidos que entregas con su historial.\n" +
        "Si inicias sesión con Google, recibimos tu nombre y correo de esa cuenta.\n" +
        "Registro anticipado en este sitio: nombre, teléfono, correo (opcional), ciudad, colonia y código postal, y el nombre y giro de tu negocio o el vehículo con el que repartirías. Solo los usamos para contactarte y darte de alta; puedes pedir que los borremos escribiendo a support@mannlex21.dev.\n" +
        "Según lo que uses: comprobantes de transferencia, fotos de la carga de un flete, y la foto (y la ubicación, si tienes el permiso activo) con la que el repartidor registra su llegada en un mandado con espera.\n" +
        "Cuando un negocio lo pide para un pedido: el archivo (PDF o imagen) o la receta médica que adjuntes. Una receta puede contener datos de salud.",
    },
    {
      heading: "2. Para qué los usamos",
      body:
        "Para operar la plataforma: crear y proteger tu cuenta, mostrar negocios y productos, procesar y asignar pedidos, calcular el envío, notificarte de lo que ocurre, calcular comisiones y dar soporte. No vendemos tus datos ni los usamos para publicidad.",
    },
    {
      heading: "3. Con quién los compartimos",
      body:
        "Entre usuarios, solo lo necesario para cada pedido: el negocio y el repartidor de un pedido ven el nombre, teléfono y dirección de entrega del cliente de ese pedido; el cliente ve el negocio y quién lo entrega. Los clientes ven la información pública de los negocios.\n" +
        "Usamos proveedores de infraestructura que procesan datos únicamente para prestar el servicio: Supabase (base de datos, autenticación y almacenamiento de imágenes), Google (inicio de sesión con Google y Firebase Cloud Messaging para notificaciones) y Expo (envío de notificaciones). No vendemos ni compartimos tus datos con terceros para fines publicitarios.",
    },
    {
      heading: "4. Ubicación y permisos",
      body:
        "Clientes y negocios: la ubicación se usa solo mientras la app está abierta, para llenar una dirección o mostrar tu zona.\nRepartidores: mientras estás En línea se pide tener la ubicación activa y, mientras llevas un pedido a domicilio, se comparte también con la app en segundo plano (con un aviso fijo en el teléfono). El cliente y el negocio de ese pedido ven por dónde vas. El recorrido se borra a los 30 días; el punto donde confirmaste la entrega se guarda con el pedido como prueba de entrega.\nTodos: La cámara y las fotos se usan solo cuando eliges subir una imagen. Puedes retirar estos permisos en los ajustes de tu teléfono.",
    },
    {
      heading: "5. Notificaciones",
      body:
        "Puedes elegir qué avisos recibir en Perfil → Preferencias → Notificaciones, o desactivarlos desde los ajustes de tu teléfono.",
    },
    {
      heading: "6. Tus derechos y eliminación de cuenta",
      body:
        "Puedes consultar y corregir tus datos desde la app. Puedes eliminar tu cuenta desde Perfil → Mi Perfil. Si no puedes entrar a la app, solicita la eliminación en la página «Eliminar mi cuenta» de este sitio.\n" +
        "Al eliminarla borramos tu perfil y los datos asociados (negocios, catálogo, direcciones). Si tienes historial de entregas o pedidos, se anonimiza tu perfil y se conservan los pedidos sin tus datos de contacto, salvo lo que la ley nos obligue a conservar.",
    },
    {
      heading: "7. Seguridad y conservación",
      body:
        "Protegemos tus datos con acceso restringido por cuenta y conexiones cifradas. Los conservamos mientras tengas una cuenta activa y el tiempo necesario para cumplir obligaciones legales. Los archivos y recetas adjuntos a un pedido son privados: solo los ven tú y ese negocio, y se borran 7 días después de que el pedido se entrega o se cancela.",
    },
    {
      heading: "8. Menores de edad",
      body: "Coco no está dirigida a menores de 18 años y no recopilamos intencionalmente datos de ellos.",
    },
    {
      heading: "9. Cambios",
      body: "Si cambiamos esta política publicaremos la nueva versión aquí y la fecha de actualización, y avisaremos en la app los cambios importantes.",
    },
    {
      heading: "10. Contacto",
      body: "Para dudas sobre privacidad o tus datos, escribe a support@mannlex21.dev.",
    },
  ],
};

export const TERMS: LegalDoc = {
  title: "Términos y Condiciones",
  intro: "Al usar Coco aceptas estos términos. Aplican a las aplicaciones Coco (clientes), Coco Negocios y Coco Repartidor.",
  sections: [
    {
      heading: "1. Qué es Coco",
      body:
        "Coco es una plataforma que conecta negocios locales con clientes y repartidores de tu localidad. Coco no prepara ni entrega los pedidos: cada negocio es responsable de sus productos y cada repartidor de sus entregas.",
    },
    {
      heading: "2. Tu cuenta",
      body:
        "Debes dar información verdadera y mantenerla actualizada. Eres responsable de la actividad de tu cuenta y de cuidar tu contraseña. Puedes eliminar tu cuenta cuando quieras desde la app o en la página «Eliminar mi cuenta».",
    },
    {
      heading: "3. Negocios",
      body:
        "El negocio es responsable de la exactitud de su catálogo, precios, horarios, tiempos de preparación y disponibilidad, de la calidad y legalidad de lo que vende y de cumplir los pedidos que acepta.",
    },
    {
      heading: "4. Repartidores",
      body:
        "El repartidor es responsable de entregar con cuidado y puntualidad los pedidos que acepta, de contar con los documentos y el vehículo que su actividad requiera y de cumplir las leyes de tránsito.",
    },
    {
      heading: "5. Pedidos y pagos",
      body:
        "Los pedidos y mandados se pagan en efectivo al recibirlos o, cuando la opción esté disponible y el negocio o repartidor la acepte, con tarjeta dentro de la app. El precio, el envío y el total se muestran antes de confirmar. Coco no cobra comisión al cliente.\n" +
        "La tarifa de envío se muestra antes de confirmar. Si un negocio ofrece envío gratis, ese envío lo paga el negocio.\n" +
        "Contracargos (cliente que desconoce un pago con tarjeta): Coco presentará las pruebas de entrega al procesador. Si aun así el cargo se revierte: con la entrega confirmada con PIN lo asume Coco; si el negocio liberó el PIN, lo asume el negocio cuando la ubicación muestra que el repartidor llegó a la dirección, y el repartidor, tras revisión de Coco, cuando no hay ubicación que lo muestre; con repartidor propio del negocio lo asume el negocio. Si el pedido no se entregó o llegó mal, lo asume quien haya incumplido. El monto puede descontarse de saldos o sumarse al adeudo.",
    },
    {
      heading: "6. Cobros a negocios",
      body:
        "Montos vigentes, con IVA incluido:\n" +
        "• Pedidos entregados o recogidos y citas realizadas: los primeros 10 de cada mes calendario no pagan comisión. Del 11 en adelante, 4 % del subtotal (productos o servicios, sin el envío), con máximo de $15 por pedido o cita.\n" +
        "• Los 10 gratis son por dueño (se comparten entre sus negocios), se reinician el día 1 y no se acumulan.\n" +
        "• Citas con apartado pagado en las que el cliente no asiste o cancela tarde: cuentan como cita realizada. Sin apartado pagado no se cobra.\n" +
        "• Cancelar un pedido ya aceptado (también de común acuerdo con el cliente): 3 sin costo cada mes; desde la cuarta se cobra el 4 %, máximo $15. Estas cancelaciones no usan los 10 gratis.\n" +
        "• Pedido a domicilio aceptado que no salga en 24 horas (en programados, desde su fecha): se cancela solo. Si no le asignaste repartidor ni intentaste ofrecerlo a uno independiente, cuenta como cancelación tuya (punto anterior). Si lo intentaste y nadie lo tomó, o no había ninguno disponible, no cuenta, tampoco si lo cancelas tú cuando ya no hay una oferta en curso.\n" +
        "• Cancelar una cita ya confirmada con menos de 24 horas de anticipación: se cobra el 4 %, máximo $15.\n" +
        "• Pedidos con tarjeta: el cliente paga a la cuenta de Coco; la comisión completa del procesador de pagos (Mercado Pago) se descuenta de la venta, aparte de la comisión de Coco, y el resto se deposita al negocio. Aceptar tarjeta es opcional.",
    },
    {
      heading: "7. Cobros a repartidores",
      body:
        "Montos vigentes, con IVA incluido:\n" +
        "• Entregas de pedidos de negocios: sus condiciones están en revisión; cualquier cobro se avisará antes de aplicarse.\n" +
        "• Mandados y fletes entregados: los primeros 10 de cada mes calendario no pagan comisión. Del 11 en adelante, 10 % de la tarifa final (incluye la contraoferta aceptada y el tiempo de espera; no incluye el dinero para compras). No hay máximo.\n" +
        "• Soltar un mandado ya tomado: 3 sin costo cada mes; desde el cuarto se cobra el 10 % de su tarifa.\n" +
        "• Reporte de carga de un flete que, al revisarlo, no procede: se cobra el 10 % de su tarifa.\n" +
        "• Mandados con tarjeta: la comisión completa del procesador de pagos (Mercado Pago) se descuenta de la tarifa. Aceptar tarjeta es opcional.",
    },
    {
      heading: "8. Periodo gratis y promociones",
      body:
        "No se cobra comisión antes de la fecha de apertura. Negocios y repartidores tienen 3 meses sin comisión desde la apertura o desde que se aprueba su cuenta, y Coco puede ofrecer descuentos temporales. La oferta vigente se muestra en la app.",
    },
    {
      heading: "9. Pago de comisiones",
      body:
        "El corte es cada lunes. Hay 7 días para pagar, por transferencia subiendo el comprobante en la app o con tarjeta cuando esté disponible (sin recargo para quien paga el adeudo). Los adeudos menores a $50 se acumulan.\n" +
        "Con un corte vencido el negocio deja de mostrarse y de recibir pedidos, y el repartidor no puede ponerse en línea, hasta que se registre el pago. No se puede eliminar una cuenta con adeudo.\n" +
        "El saldo a favor (por ejemplo, de ventas con tarjeta) se deposita a la cuenta bancaria registrada.\n" +
        "Un pedido para recoger, un envío que ya salió con repartidor, un mandado o una cita que no se cierre en 24 horas se considera realizado y se cobra. Si el cliente confirma que sí recibió un pedido sin repartidor asignado, cuenta como entregado y se cobra.",
    },
    {
      heading: "10. No desviar operaciones",
      body:
        "Negocios y repartidores no pueden usar los datos de un cliente obtenidos en Coco para llevar sus pedidos o citas fuera de la plataforma y evitar la comisión, ni pedirle que cancele para atenderlo por fuera. Hacerlo puede causar la suspensión de la cuenta.",
    },
    {
      heading: "11. Citas",
      body:
        "El cliente recupera su apartado si cancela con la anticipación que indica el negocio (máximo 2 días) o durante la primera hora después de apartar, si faltan más de 2 horas. Si cancela tarde, el negocio lo conserva.\n" +
        "La inasistencia puede marcarse a partir de 10 minutos después de la hora. Un negocio que cancele 3 citas confirmadas con menos de 24 horas en 30 días puede ser suspendido.",
    },
    {
      heading: "12. Mandados con espera y fletes",
      body:
        "La espera incluye 20 minutos; cada 10 minutos extra cuestan $10, hasta el máximo que el cliente autorice (tope de 60 minutos).\n" +
        "En un flete el cliente debe describir la carga con verdad y subir fotos. Si no coincide, el repartidor puede cancelar reportándolo; los reportes falsos, de cualquiera de las partes, se sancionan.",
    },
    {
      heading: "13. Uso permitido",
      body:
        "No puedes usar Coco para actividades ilegales, publicar contenido engañoso u ofensivo, ni intentar vulnerar la plataforma. Podemos limitar o suspender cuentas que lo hagan.",
    },
    {
      heading: "14. Productos y contenido prohibidos",
      body:
        "No se puede publicar, vender ni pedir por Coco, incluidos los mandados:\n" +
        "• Drogas ilegales y productos derivados de ellas.\n" +
        "• Medicamentos que requieren receta médica y sustancias controladas.\n" +
        "• Armas, municiones, explosivos y pirotecnia.\n" +
        "• Contenido o productos sexuales para adultos.\n" +
        "• Cigarrillos electrónicos y vapeadores.\n" +
        "• Mercancía robada, falsificada o que no tengas derecho a vender, y animales silvestres.\n" +
        "• Cualquier otro producto o servicio prohibido por la ley en México.\n" +
        "Las bebidas alcohólicas solo las puede publicar un negocio autorizado por Coco, con sus permisos vigentes, y solo se entregan a mayores de edad.\n" +
        "Las fotos, nombres y descripciones deben corresponder a lo que se vende y no pueden incluir desnudos, violencia, odio ni datos de otras personas.",
    },
    {
      heading: "15. Reportes, advertencias y suspensión",
      body:
        "Los productos se publican sin revisión previa: el negocio responde por lo que publica. Cualquier cliente puede reportar un producto o un negocio desde la app.\n" +
        "Coco puede, al revisar un reporte o por su cuenta, ocultar o eliminar productos, secciones, extras, fotos o textos, y avisará al negocio con el motivo. Algunas palabras no se pueden usar en el catálogo.\n" +
        "Según la gravedad y la repetición, Coco puede enviar una advertencia, suspender el negocio o la cuenta, o darlos de baja. Una falta grave (por ejemplo, drogas, armas o contenido sexual con menores) causa la baja inmediata, sin advertencia previa, y puede denunciarse a las autoridades.\n" +
        "Si crees que una medida fue un error, escribe a support@mannlex21.dev.",
    },
    {
      heading: "16. Cambios y contacto",
      body:
        "Podemos actualizar estos términos; los cambios importantes se avisarán en la app. Seguir usando Coco después de un cambio implica aceptarlo. Contacto: support@mannlex21.dev.",
    },
  ],
};

export const COPYRIGHT: LegalDoc = {
  title: "Derechos de autor",
  intro: "© Coco. Todos los derechos reservados.",
  sections: [
    {
      heading: "1. Titularidad",
      body:
        "Las aplicaciones Coco, Coco Negocios y Coco Repartidor, este sitio web y todo su contenido (código, diseño, interfaz, textos, logotipos, nombre, ilustraciones y demás materiales) son propiedad de Coco o de sus licenciantes y están protegidos por la Ley Federal del Derecho de Autor, la Ley Federal de Protección a la Propiedad Industrial y los tratados internacionales aplicables.",
    },
    {
      heading: "2. Uso permitido",
      body:
        "Puedes usar las aplicaciones y el sitio para los fines para los que fueron creados. No puedes copiar, modificar, distribuir, vender, descompilar ni crear obras derivadas de ellos, ni usar el nombre o los logotipos de Coco sin autorización previa y por escrito.",
    },
    {
      heading: "3. Contenido de los negocios y usuarios",
      body:
        "Las imágenes, nombres, descripciones y catálogos que los negocios publican, así como las fotos y demás contenido que subes, siguen siendo tuyos. Al publicarlos en Coco nos autorizas a mostrarlos dentro de la plataforma únicamente para prestar el servicio. Eres responsable de contar con los derechos sobre lo que subes.",
    },
    {
      heading: "4. Marcas",
      body:
        "«Coco» y sus logotipos son marcas de sus titulares. Otras marcas o nombres que aparezcan pertenecen a sus respectivos dueños.",
    },
    {
      heading: "5. Software de terceros",
      body:
        "Coco usa software de código abierto y servicios de terceros, que conservan sus propias licencias y derechos.",
    },
    {
      heading: "6. Infracciones",
      body:
        "Si crees que contenido publicado en Coco infringe tus derechos, escríbenos a support@mannlex21.dev con tu nombre, la descripción de la obra, dónde aparece y una declaración de que eres el titular o actúas en su nombre. Revisaremos el aviso y, de ser procedente, retiraremos el contenido.",
    },
  ],
};
