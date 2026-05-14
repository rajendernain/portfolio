// /** @type {import('next').NextConfig} */
// const nextConfig = {
// 	/* config options here */
// 	reactCompiler: true,
// 	skipTrailingSlashRedirect: true,
//     images:{
//         remotePatterns:[
//             {
//                 protocol: 'https',
//                 hostname: "ik.imagekit.io"
//             },
//             {
//                 protocol: 'https',
//                 hostname: "aperture.ai"
//             }
//         ]
//     },
//     allowedDevOrigins:['*.ngrok-free.app','http:10.213.141.168:3000']
// };
//
// export default nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactCompiler: true,
    skipTrailingSlashRedirect: true,

    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "ik.imagekit.io",
            },
            {
                protocol: "https",
                hostname: "aperture.ai",
            },
        ],
    },

    allowedDevOrigins: [
        "http://10.213.141.168:3000",
        "http://localhost:3000",
        "/_next/*",
        "/_next/* resource",
        "local-origin.dev", "*.local-origin.dev",
        "*.ngrok-free.app",
        "*.vercel.app"
    ],
};

export default nextConfig;