// import {syncUsers} from "@/utils/sync/mongo_pipe";
//
// export async function POST() {
//     try {
//         const result = await syncUsers();
//
//         return Response.json({
//             success: true,
//             result,
//         });
//     } catch (error) {
//         return Response.json(
//             { success: false, message: error.message },
//             { status: 500 }
//         );
//     }
// }
import {syncProjects} from "@/utils/sync/mongo_pipe";

export async function POST() {
    try {
        const result = await syncAllData();

        return Response.json({
            success: result.success,
            result,
        });
    } catch (error) {
        return Response.json(
            { success: false, message: error.message },
            { status: 500 }
        );
    }
}
