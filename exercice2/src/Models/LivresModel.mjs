import mongoose from "mongoose";
const booksSchema=new mongoose.Schema({
    id:{type:mongoose.Schema.Types.Int32,required:true},
    titre:{type:mongoose.Schema.Types.String,required:true},
    auteur:{type:mongoose.Schema.Types.String,required:true},
    annee:{type:mongoose.Schema.Types.Int32,required:true},
});

export const Book=mongoose.model('Book',booksSchema);