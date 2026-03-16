import { Request, Response } from 'express';
import { BookRepository, CustomError, GetBooks, RegisterBook, RegisterBookDto } from '../../domain';

export class BookController {


    constructor(
        private readonly bookRepository: BookRepository,
    ) { }

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message })
        }
        console.log(error);
        return res.status(500).json({ error: 'Internal Server Error' });
    };

    registerBook = (req: Request, res: Response) => {
        const [error, registerBookDto] = RegisterBookDto.create(req.body);
        if (error) {
            res.status(400).json({ error });
            return;
        }
        new RegisterBook(this.bookRepository).execute(registerBookDto!)
            .then(data => res.json(data))
            .catch(error => this.handleError(error, res));
    }


    getBooks = (req: Request, res: Response) => {
        const { category } = req.params;
        new GetBooks(this.bookRepository).getBooks(category as string)
            .then((books) => res.status(200).json({
                books,
            }))
            .catch((error) => this.handleError(error, res));
    }
}