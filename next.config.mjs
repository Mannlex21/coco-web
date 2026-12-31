/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Ya no hay preregistro; /registro sigue en publicaciones y mensajes enviados.
  async redirects() {
    return [
      { source: "/registro", has: [{ type: "query", key: "tipo", value: "repartidor" }], destination: "/store/driver", permanent: false },
      { source: "/registro", destination: "/store?os=web", permanent: false },
    ];
  },
};
export default nextConfig;
