
import { envs } from "./config";
import { MongoDatabase } from "./data/mongodb";
import { AppRoutes } from "./presentation/route";
import { Server } from "./presentation/serve";


(() => {
    main();
})()

async function main() {
    await MongoDatabase.connect({
        dbName: envs.MONGO_DB_NAME,
        mongoUrl: envs.MONGO_URL,
    });

    new Server({
        port: envs.PORT,
        routes: AppRoutes.routes,
    }).start();
}
