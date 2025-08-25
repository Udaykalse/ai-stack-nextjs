

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.vecteezy.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com", 
      }
    ],
  },
  serverRuntimeConfig:{
    pinecone:{
      apikey:process.env.PINECONE_APIKEY,
    }
  },
  publicRuntimeConfig:{
    hfToken:process.env.HF_TOKEN,
  }
};

module.exports = nextConfig;

