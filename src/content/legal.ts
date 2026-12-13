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
        "Si inicias sesión con Google, recibimos tu nombre y correo de esa cuenta.",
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
        "La ubicación se usa solo mientras la app está abierta y únicamente para llenar una dirección o mostrar tu zona. No rastreamos tu ubicación en segundo plano. La cámara y las fotos se usan solo cuando eliges subir una imagen. Puedes retirar estos permisos en los ajustes de tu teléfono.",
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
        "Protegemos tus datos con acceso restringido por cuenta y conexiones cifradas. Los conservamos mientras tengas una cuenta activa y el tiempo necesario para cumplir obligaciones legales.",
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
        "Los pedidos se pagan en efectivo al recibirlos. El precio, el envío y el total se muestran antes de confirmar. Cada negocio y repartidor define lo que le corresponde según las reglas mostradas en la app.",
    },
    {
      heading: "6. Uso permitido",
      body:
        "No puedes usar Coco para actividades ilegales, publicar contenido engañoso u ofensivo, ni intentar vulnerar la plataforma. Podemos limitar o suspender cuentas que lo hagan.",
    },
    {
      heading: "7. Cambios y contacto",
      body:
        "Podemos actualizar estos términos; los cambios importantes se avisarán en la app. Seguir usando Coco después de un cambio implica aceptarlo. Contacto: support@mannlex21.dev.",
    },
  ],
};
