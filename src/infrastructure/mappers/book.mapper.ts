import { CustomError, BookEntity } from "../../domain";

export class BookMapper {
    static bookEntityFromObject(object: { [key: string]: any }) {
        const { id, _id, bookName, category } = object;

        if (!_id || !id) {
            throw CustomError.badRequest('Missing id');
        }
        if (!bookName) throw CustomError.badRequest('Missing bookName');
        if (!category) throw CustomError.badRequest('Missing category');

        return new BookEntity(
            _id || id,
            bookName,
            category,
        );
    }
}