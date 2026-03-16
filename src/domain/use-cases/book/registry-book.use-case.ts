import { BookRepository, BookReturn } from "../..";
import { RegisterBookDto } from "../../dtos/registry-book/register-book.dto";

interface RegisterBookUseCase {
    execute(loginUserDto: RegisterBookDto): Promise<BookReturn>;
}

export class RegisterBook implements RegisterBookUseCase {
    constructor(
        private readonly bookRepository: BookRepository,
    ) { }

    async execute(registerBookDto: RegisterBookDto): Promise<BookReturn> {
        const book = await this.bookRepository.registerBook(registerBookDto);

        return {
            book: {
                id: book.id,
                bookName: book.bookName,
                category: book.category,
            }
        }
    }

}