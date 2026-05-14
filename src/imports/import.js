import {config} from "dotenv";

config({ override: true });


const node_environment = process.env.NODE_ENV;
const dev_databaseUrl = process.env.DEV_DATABASE_URL;
const prod_databaseUrl = process.env.PROD_DATABASE_URL;
const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
const tokenSecret = process.env.TOKEN_SECRET;
const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const senderEmail = process.env.SENDER_EMAIL;
const image_kit_public_key = process.env.IMAGEKIT_PUBLIC_KEY
const image_kit_private_key = process.env.IMAGEKIT_PRIVATE_KEY
const image_kit_url_endpoint = process.env.IMAGEKIT_URL_ENDPOINT


export {
    dev_databaseUrl,
    node_environment,
    prod_databaseUrl,
    redisUrl,
    redisToken,
    tokenSecret,
    smtpHost,
    smtpPass,
    smtpPort,
    smtpUser,
    senderEmail,
    image_kit_public_key,
    image_kit_private_key,
    image_kit_url_endpoint
};
