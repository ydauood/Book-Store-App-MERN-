import mongoose from "mongoose";
import { Timestamp } from "typeorm";


const bookScheme =  mongoose.Schema({

    title: {
        type: String,
        required: true

    },

     author: {
        type: String,
        required: true

    },

       publishYear: {
        type: Number,
        required: true

    },

 }
 ,{
    timestamps: true
 }

)

export const Book = mongoose.model('Book', bookScheme);