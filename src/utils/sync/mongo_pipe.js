// import {connectDevDB, connectProdDB} from "@/db/syncConn";
//
// export async function syncUsers() {
//
//     /** 🛑 SAFETY GUARD */
//     if (process.env.NODE_ENV !== "development") {
//         throw new Error("Sync blocked outside development environment");
//     }
//
//     const devConn = await connectDevDB();
//     const prodConn = await connectProdDB();
//
//     const devUsers = await devConn.collection("authentications").find().toArray();
//
//     if (!devUsers.length) {
//         return { message: "No users found in dev database" };
//     }
//
//     const operations = devUsers.map((user) => {
//
//         /** ✅ Strip internal Mongo fields */
//         const {
//             _id,
//             __v,
//             password,
//             forgotpasswordtoken,
//             forgotpasswordtokenexpiry,
//             verifytoken,
//             verifytokenexpiry,
//             twoFactorSecret,
//             ...safeUser
//         } = user;
//         // return {
//         //     updateOne: {
//         //         filter: { email: safeUser.email },  // UNIQUE KEY
//         //         update: { $set: safeUser },
//         //         upsert: true,
//         //     },
//         // };
//         return {
//             updateOne: {
//                 filter: { email: safeUser.email },
//                 update: {
//                     $set: safeUser,
//                     $setOnInsert: { password }, // ONLY for new users
//                 },
//                 upsert: true,
//             },
//         };
//     });
//
//     /** ✅ Bulk operation = fast + atomic */
//     const result = await prodConn.collection("authentications").bulkWrite(operations);
//
//     // const BATCH_SIZE = 500;
//     //
//     // for (let i = 0; i < operations.length; i += BATCH_SIZE) {
//     //     await prodConn.collection("users")
//     //         .bulkWrite(operations.slice(i, i + BATCH_SIZE));
//     // }
//
//     return {
//         scanned: devUsers.length,
//         matched: result.matchedCount,
//         modified: result.modifiedCount,
//         upserted: result.upsertedCount,
//     };
// }


import {connectDevDB, connectProdDB} from "@/db/syncConn";
import mongoose from "mongoose";

const {ObjectId} = mongoose.Types;

export async function syncProjects() {
    /** 🛑 SAFETY GUARD */
    if (process.env.NODE_ENV !== "development") {
        throw new Error("Sync blocked outside development environment");
    }

    const devConn = await connectDevDB();
    const prodConn = await connectProdDB();

    const devProjects = await devConn.collection("projects").find().toArray();

    if (!devProjects.length) {
        return { message: "No projects found in dev database" };
    }

    // Get unique user IDs from projects
    const devUserIds = [...new Set(devProjects.map(p => p.userid?.toString()).filter(Boolean))];

    // Map dev users to prod users by email (assumes you ran syncUsers first)
    const devUsers = await devConn.collection("authentications")
        .find({ _id: { $in: devUserIds.map(id => new ObjectId(id)) } })
        .toArray();
    
    // Extract only needed fields manually
    const devUsersFiltered = devUsers.map(u => ({ email: u.email, _id: u._id }));

    const devUserIdToEmail = new Map(devUsersFiltered.map(u => [u._id.toString(), u.email]));

    const prodUsers = await prodConn.collection("authentications")
        .find({ email: { $in: devUsersFiltered.map(u => u.email).filter(Boolean) } })
        .toArray();
    
    // Extract only needed fields manually
    const prodUsersFiltered = prodUsers.map(u => ({ email: u.email, _id: u._id }));

    const emailToProdUserId = new Map(prodUsersFiltered.map(u => [u.email, u._id]));

    // Build mapping: devUserId -> prodUserId
    const userIdMap = new Map();
    for (const [devId, email] of devUserIdToEmail) {
        const prodId = emailToProdUserId.get(email);
        if (prodId) userIdMap.set(devId, prodId);
    }

    const operations = [];
    let skipped = 0;
    const orphaned = [];

    for (const project of devProjects) {
        const devUserId = project.userid?.toString();
        const prodUserId = userIdMap.get(devUserId);

        // Skip if no matching user in prod (would break reference)
        if (!prodUserId) {
            orphaned.push(project.title || project.projectId);
            skipped++;
            continue;
        }

        // ✅ PRESERVE ALL DATA - only remap the userid reference
        const projectData = {
            ...project,           // Keep _id, __v, projectId, everything
            userid: prodUserId    // Only change: point to correct prod user
        };

        operations.push({
            updateOne: {
                filter: { _id: project._id },  // Match by original _id to preserve identity
                update: {
                    $set: projectData,
                    // On insert, ensure we use the original _id
                    $setOnInsert: { _id: project._id }
                },
                upsert: true,
            },
        });
    }

    if (operations.length === 0) {
        return {
            scanned: devProjects.length,
            skipped,
            orphaned,
            message: "No valid projects to sync - run syncUsers first"
        };
    }

    // Execute in batches
    const BATCH_SIZE = 500;
    let result = { matchedCount: 0, modifiedCount: 0, upsertedCount: 0 };

    for (let i = 0; i < operations.length; i += BATCH_SIZE) {
        const batch = operations.slice(i, i + BATCH_SIZE);
        const batchResult = await prodConn.collection("projects").bulkWrite(batch);

        result.matchedCount += batchResult.matchedCount;
        result.modifiedCount += batchResult.modifiedCount;
        result.upsertedCount += batchResult.upsertedCount;
    }

    return {
        scanned: devProjects.length,
        skipped,
        orphanedProjects: orphaned,
        processed: operations.length,
        matched: result.matchedCount,
        modified: result.modifiedCount,
        upserted: result.upsertedCount,
        notes: "All fields preserved including _id and __v. Only userid remapped for referential integrity."
    };
}

/**
 * Sync all portfolio data from dev to production
 * Includes: users, projects, about, hero sections
 */
export async function syncAllData() {
    /** 🛑 SAFETY GUARD */
    if (process.env.NODE_ENV !== "development") {
        throw new Error("Sync blocked outside development environment");
    }

    const results = {
        users: null,
        projects: null,
        about: null,
        hero: null,
        errors: []
    };

    try {
        // Step 1: Sync users first (required for referential integrity)
        console.log("Syncing users...");
        results.users = await syncUsersData();
        
        // Step 2: Sync projects (depends on users)
        console.log("Syncing projects...");
        results.projects = await syncProjects();
        
        // Step 3: Sync about sections
        console.log("Syncing about sections...");
        results.about = await syncCollection("abouts", "aboutId");
        
        // Step 4: Sync hero sections  
        console.log("Syncing hero sections...");
        results.hero = await syncCollection("heroes", "heroId");
        
        return {
            success: true,
            message: "All data synced successfully",
            results
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
            results,
            error: error.stack
        };
    }
}

/**
 * Generic collection sync function
 */
async function syncCollection(collectionName, idField) {
    const devConn = await connectDevDB();
    const prodConn = await connectProdDB();

    const devData = await devConn.collection(collectionName).find().toArray();

    if (!devData.length) {
        return { message: `No data found in ${collectionName}` };
    }

    const operations = devData.map((item) => ({
        updateOne: {
            filter: { [idField]: item[idField] || item._id },
            update: { $set: item },
            upsert: true,
        },
    }));

    const result = await prodConn.collection(collectionName).bulkWrite(operations);

    return {
        collection: collectionName,
        scanned: devData.length,
        matched: result.matchedCount,
        modified: result.modifiedCount,
        upserted: result.upsertedCount,
    };
}

/**
 * Sync users function (standalone)
 */
async function syncUsersData() {
    const devConn = await connectDevDB();
    const prodConn = await connectProdDB();

    const devUsers = await devConn.collection("authentications").find().toArray();

    if (!devUsers.length) {
        return { message: "No users found in dev database" };
    }

    const operations = devUsers.map((user) => {
        const {
            _id,
            __v,
            password,
            forgotpasswordtoken,
            forgotpasswordtokenexpiry,
            verifytoken,
            verifytokenexpiry,
            twoFactorSecret,
            ...safeUser
        } = user;

        return {
            updateOne: {
                filter: { email: safeUser.email },
                update: {
                    $set: safeUser,
                    $setOnInsert: { password },
                },
                upsert: true,
            },
        };
    });

    const result = await prodConn.collection("authentications").bulkWrite(operations);

    return {
        scanned: devUsers.length,
        matched: result.matchedCount,
        modified: result.modifiedCount,
        upserted: result.upsertedCount,
    };
}
