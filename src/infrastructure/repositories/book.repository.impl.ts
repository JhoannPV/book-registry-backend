import { BookDatasource, BookEntity, BookRepository, BooksEntity, RegisterBookDto } from "../../domain";

export class BookRepositoryImpl implements BookRepository {
    constructor(
        private readonly bookDatasource: BookDatasource,
    ) { }

    async registerBook(registerBookDto: RegisterBookDto): Promise<BookEntity> {
        return await this.bookDatasource.registerBook(registerBookDto);
    }

    async getBooks(category: string): Promise<BooksEntity[]> {
        return await this.bookDatasource.getBooks(category);
    }

}