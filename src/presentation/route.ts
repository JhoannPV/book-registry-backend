import { Router } from "express";
import { BookRoutes } from "./book/routes";

export class AppRoutes {
    static get routes(): Router {
        const router = Router();

        // Definir todas mis rutas principales
        router.use('/api/libros', BookRoutes.routes);

        return router;
    }
}