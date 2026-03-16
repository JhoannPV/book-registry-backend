
export class RegisterBookDto {
    constructor(
        public bookName: string,
        public category: string,
    ) { }

    static create(object: { [key: string]: any }): [string?, RegisterBookDto?] {
        const { bookName, category } = object;
        if (!bookName) return ['Missing bookName'];
        if (!category) return ['Missing category'];

        return [undefined, new RegisterBookDto(bookName, category)];
    }
}
