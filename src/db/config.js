import mongoose from "mongoose";
import logger from "@/logger/logger.config";

const MONGO_URI = process.env.PROD_DATABASE_URL

if (!MONGO_URI) {
	throw new Error("MongoDB URI missing for current environment");
}

// Cache connection across hot reloads
let cached = global.mongoose;

if (!cached) {
	cached = global.mongoose = { conn: null, promise: null };
}

export async function connectionDb() {
		// if (cached.conn) {
		// 	console.log("✅ CACHE HIT - Using existing DB connection");
		// 	return cached.conn;
		// }
		//
		// // THIS LINE SHOULD ONLY PRINT ONCE even if API hits twice
		// console.log("❌ NEW CONNECTION - Creating fresh MongoDB connection");
		//
		// if (!cached.promise) {
		// 	logger.info(`Connecting to MongoDB (${process.env.NODE_ENV})`);
		// 	cached.promise = mongoose.connect(MONGO_URI, {
		// 		bufferCommands: false,
		// 		maxPoolSize: 10,
		// 	});
		// }


	// Return existing connection (not promise)
	if (cached.conn) {
		return cached.conn;
	}

	// Create new connection promise if none exists
	if (!cached.promise) {
		const opts = {
			bufferCommands: false,
			maxPoolSize: 10, // Good for serverless/Next.js
		};
		cached.promise = mongoose.connect(MONGO_URI, opts);
	}

	try {
		// FIX 1: Actually await the promise and store the mongoose instance
		cached.conn = await cached.promise;
		logger.info("MongoDB connected successfully");
	} catch (err) {
		// FIX 2: Reset promise on failure so next call can retry
		cached.promise = null;
		logger.error("MongoDB connection failed:", err);
		throw err;
	}

	// FIX 3: Setup event listeners on the actual connection
	const connection = cached.conn.connection;

	connection.on("error", (err) => {
		logger.error("MongoDB runtime error:", err);
	});

	connection.on("disconnected", () => {
		logger.warn("MongoDB disconnected");
		// Optional: Uncomment below to force reconnect on next call
		// cached.conn = null;
		// cached.promise = null;
	});

	connection.on("reconnected", () => {
		logger.info("MongoDB reconnected");
	});

	// FIX 4: Graceful shutdown
	process.on("SIGINT", async () => {
		if (cached.conn) {
			await cached.conn.connection.close();
			logger.info("MongoDB connection closed (app termination)");
		}
		process.exit(0);
	});

	return cached.conn;
}