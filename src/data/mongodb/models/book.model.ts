import mongoose, { Schema } from 'mongoose';

const bookSchema = new Schema({
    bookName: {
        type: String,
        required: [true, 'genreName es required']
    },
    category: {
        type: String,
        required: [true, 'category es required'],
    },

});

export const BookModel = mongoose.model('Book', bookSchema);