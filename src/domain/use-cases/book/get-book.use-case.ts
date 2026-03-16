import { BooksEntity } from "../../entities/books.entity";
import { BookRepository } from "../../repositories/book.repository";

interface GetBooksUseCase {
    getBooks(category: string): Promise<BooksEntity[]>;
}

export class GetBooks implements GetBooksUseCase {
    constructor(
        private readonly bookRepository: BookRepository,
    ) { }

    async getBooks(category: string): Promise<BooksEntity[]> {

        const books = await this.bookRepository.getBooks(category);

        return books;
    }

}