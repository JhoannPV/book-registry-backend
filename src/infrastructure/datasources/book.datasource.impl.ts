import { BookDatasource, BookEntity, BooksEntity, CustomError, RegisterBookDto } from "../../domain";
import { BookModel } from "../../data/mongodb";
import { BookMapper } from "../mappers/book.mapper";

export class BookDatasourceImpl implements BookDatasource {

    async registerBook(registerBookDto: RegisterBookDto): Promise<BookEntity> {
        const { bookName, category } = registerBookDto;

        try {
            const book = await BookModel.create({
                bookName: bookName,
                category: category,
            });

            await book.save();

            return BookMapper.bookEntityFromObject(book);

        } catch (error) {
            if (error instanceof CustomError) {
                throw error;
            }
            throw CustomError.internalServer();
        }
    }

    async getBooks(category: string): Promise<BooksEntity[]> {
        try {
            const books = await BookModel.find({ category });
            return books.map(book => ({
                id: book.id.toString(),
                bookName: book.bookName,
            }));
        } catch (error) {
            throw CustomError.internalServer();
        }
    }
}