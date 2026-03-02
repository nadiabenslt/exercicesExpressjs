import mongoose from "mongoose";
const studentsSchema=new mongoose.Schema({
    id:{type:mongoose.Schema.Types.Int32,required:true},
    nom:{type:mongoose.Schema.Types.String,required:true},
    age:{type:mongoose.Schema.Types.Int32,required:true},
    filiere:{type:mongoose.Schema.Types.String,required:true},
    email:{type:mongoose.Schema.Types.String,required:true,unique:true},
    mot_de_passe:{type:mongoose.Schema.Types.String,required:true},
})

export const Student=mongoose.model('Student',studentsSchema)