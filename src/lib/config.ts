export const SITE = {
  name: "Coco",
  url: "https://coco.mannlex21.dev",
  supportEmail: "support@mannlex21.dev",
  legalUpdated: "25 de diciembre de 2026",
} as const;

export type AppId = "client" | "business" | "driver";

export interface AppInfo {
  id: AppId;
  name: string;
  short: string;
  tagline: string;
  blurb: string;
  color: string;
  features: string[];
  playUrl: string;
  appStoreUrl: string;
  webUrl: string;
}

// Los enlaces vienen de variables de entorno; vacío = «Próximamente».
// Excepción: Negocios y Repartidor ya son públicas en Google Play; la de Clientes aún no.
// Las apps web llevan además candado: sin NEXT_PUBLIC_WEB_OPEN=true su enlace queda vacío.
const WEB_OPEN = process.env.NEXT_PUBLIC_WEB_OPEN === "true";
const PLAY = "https://play.google.com/store/apps/details?id=com.mannlex21.coco_app";
export const APPS: AppInfo[] = [
  {
    id: "client",
    name: "Coco",
    short: "Clientes",
    tagline: "Pídelo, lo llevamos.",
    blurb: "Comida, tiendas, servicios y mandados a tu puerta. Elige, pide y sigue tu pedido desde el teléfono.",
    color: "#2BB673",
    features: ["Menús con fotos y extras a tu gusto", "Envío a domicilio o recoger en el negocio", "Mandados: que alguien lo haga por ti", "Sigue tu pedido en tiempo real"],
    playUrl: process.env.NEXT_PUBLIC_PLAY_URL_CLIENT ?? "",
    appStoreUrl: process.env.NEXT_PUBLIC_APPSTORE_URL_CLIENT ?? "",
    webUrl: WEB_OPEN ? (process.env.NEXT_PUBLIC_WEB_URL_CLIENT ?? "") : "",
  },
  {
    id: "business",
    name: "Coco Negocios",
    short: "Negocios",
    tagline: "Publícalo, te lo piden.",
    blurb: "Para dueños y equipos de negocios locales: publica tu catálogo, recibe pedidos y decide cómo se reparten.",
    color: "#FF6B4A",
    features: ["Pedidos con aviso inmediato", "Catálogo con secciones, extras y fotos", "Repartidores propios o independientes", "Control del efectivo y de tus ventas"],
    playUrl: process.env.NEXT_PUBLIC_PLAY_URL_BUSINESS || `${PLAY}.business`,
    appStoreUrl: process.env.NEXT_PUBLIC_APPSTORE_URL_BUSINESS ?? "",
    webUrl: WEB_OPEN ? (process.env.NEXT_PUBLIC_WEB_URL_BUSINESS ?? "") : "",
  },
  {
    id: "driver",
    name: "Coco Repartidor",
    short: "Repartidores",
    tagline: "Llévalo, gánalo.",
    blurb: "Reparte cuando quieras, como independiente o con los negocios donde trabajas, y gana por cada entrega.",
    color: "#3B82F6",
    features: ["Conéctate y recibe ofertas de entrega", "Ves lo que ganas antes de aceptar", "Ruta, llamada y WhatsApp en cada pedido", "Tus entregas y ganancias del día, semana y mes"],
    playUrl: process.env.NEXT_PUBLIC_PLAY_URL_DRIVER || `${PLAY}.driver`,
    appStoreUrl: process.env.NEXT_PUBLIC_APPSTORE_URL_DRIVER ?? "",
    webUrl: WEB_OPEN ? (process.env.NEXT_PUBLIC_WEB_URL_DRIVER ?? "") : "",
  },
];

// Redes sociales. Sin enlace se muestran como «Próximamente».
export const SOCIALS: readonly { id: "facebook" | "instagram" | "whatsapp"; label: string; url: string }[] = [
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=61597504652438" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/coco.delivery" },
  { id: "whatsapp", label: "WhatsApp", url: "https://wa.me/523231000781" },
];
