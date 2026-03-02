import { Student } from "../Models/EtudiantsModel.mjs";
import express from 'express';
import { authMiddlware } from "../Middlwares/authMiddlware.mjs";
export const studentsRouter1=express.Router();

studentsRouter1.get('/students',authMiddlware,async (req,res)=>{
    const studnt=await Student.find();
    if(!studnt){
        return res.status(404).send('no student exists');
    }
    return res.status(200).send(studnt);
})
studentsRouter1.get('/students/:id',async (req,res)=>{
    const {id}=req.params;
    const students=await Student.find();
    const studentWithId=students.find((student)=>student.id==id);
    if(!studentWithId){
        return res.status(404).send('cet id n est pas disponible');
    }
    return res.status(200).send(studentWithId)
})