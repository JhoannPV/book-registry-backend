import { Router } from "express";
import { BookController } from "./controller";
import { BookDatasourceImpl, BookRepositoryImpl } from "../../infrastructure";

export class BookRoutes {
    static get routes(): Router {
        const router = Router();
        const datasource = new BookDatasourceImpl();
        const authRepository = new BookRepositoryImpl(datasource);
        const controller = new BookController(authRepository);

        router.post('/register', controller.registerBook);

        router.get('/get/:category', controller.getBooks);

        return router;
    }
}