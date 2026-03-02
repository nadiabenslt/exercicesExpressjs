import mongoose from "mongoose";
const moviesSchema=new mongoose.Schema({
    id:{type:mongoose.Schema.Types.Int32,required:true},
    titre:{type:mongoose.Schema.Types.String,required:true},
    realisateur:{type:mongoose.Schema.Types.String,required:true},
    annee:{type:mongoose.Schema.Types.Int32,required:true},
    genre:{type:mongoose.Schema.Types.String,required:true},
})

export const Movie=mongoose.model('Movie',moviesSchema)