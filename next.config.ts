import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/sewa-mobil/1",
        destination: "/sewa-mobil/toyota-alphard",
        permanent: true,
      },
      {
        source: "/sewa-mobil/2",
        destination: "/sewa-mobil/toyota-avanza",
        permanent: true,
      },
      {
        source: "/sewa-mobil/3",
        destination: "/sewa-mobil/toyota-innova-reborn",
        permanent: true,
      },
      {
        source: "/sewa-mobil/4",
        destination: "/sewa-mobil/toyota-innova-zenix-q",
        permanent: true,
      },
      {
        source: "/sewa-mobil/5",
        destination: "/sewa-mobil/toyota-hiace-premio",
        permanent: true,
      },
      {
        source: "/sewa-mobil/6",
        destination: "/sewa-mobil/toyota-innova-zenix-g",
        permanent: true,
      },
      {
        source: "/sewa-mobil/7",
        destination: "/sewa-mobil/toyota-hiace-commuter",
        permanent: true,
      },
      {
        source: "/sewa-bus/8",
        destination: "/sewa-bus/medium-bus-pariwisata",
        permanent: true,
      },
      {
        source: "/sewa-bus/9",
        destination: "/sewa-bus/big-bus-pariwisata",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
