import mongoose from "mongoose";
import {dev_databaseUrl, prod_databaseUrl} from "@/imports/import";

// Cache connections
let devConnCache = null;
let prodConnCache = null;

export async function connectDevDB() {
    if (!dev_databaseUrl) {
        throw new Error("DEV_DATABASE_URL missing");
    }
    
    if (devConnCache) {
        return devConnCache;
    }
    
    devConnCache = mongoose.createConnection(dev_databaseUrl);
    
    // Wait for connection to be ready
    await new Promise((resolve, reject) => {
        devConnCache.once('open', resolve);
        devConnCache.once('error', reject);
    });
    
    return devConnCache;
}

export async function connectProdDB() {
    if (!prod_databaseUrl) {
        throw new Error("PROD_DATABASE_URL missing");
    }
    
    if (prodConnCache) {
        return prodConnCache;
    }
    
    prodConnCache = mongoose.createConnection(prod_databaseUrl);
    
    // Wait for connection to be ready
    await new Promise((resolve, reject) => {
        prodConnCache.once('open', resolve);
        prodConnCache.once('error', reject);
    });
    
    return prodConnCache;
}
