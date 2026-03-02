import { Student } from "../Models/EtudiantsModel.mjs";
import bcrypt from "bcryptjs";
import express from 'express';
export const studentsRouter2=express.Router();
studentsRouter2.put('/students/:id',async (req,res)=>{
    const {id}=req.params;
    const {nom,age,filiere,email,mot_de_passe}=req.body;
    const cryptedPwd=await bcrypt.hash(mot_de_passe,10)
    const students=await Student.findOneAndUpdate({id:id},{nom,age,filiere,email,mot_de_passe:cryptedPwd},{new:true});
    if(!students){ 
        return res.status(404).send('student not found');
    }
    return res.status(200).send({
        msg:'student updated successfuly',
        students
    });
})