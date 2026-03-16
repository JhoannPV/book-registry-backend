import { BookEntity, BooksEntity, RegisterBookDto } from "..";
//Crear una clase abstracta permitirá que no se pueda instanciar la clase sino que se deba heredar de ella.
export abstract class BookDatasource {

    abstract registerBook(registerBookDto: RegisterBookDto): Promise<BookEntity>;

    abstract getBooks(category: string): Promise<BooksEntity[]>;

}