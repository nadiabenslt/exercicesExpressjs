import { Student } from "../Models/EtudiantsModel.mjs";
import express from 'express';
export const studentsRouter3=express.Router();
studentsRouter3.delete('/students/:id',async (req,res)=>{
    const {id}=req.params;
    const students=await Student.findOneAndDelete({id:id});
    if(!students){ 
        return res.status(404).send('student not found');
    }
    return res.status(200).send({
        msg:'student deleted successfuly'
    });
})