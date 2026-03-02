import { Student } from "../Models/EtudiantsModel.mjs";
import bcrypt from 'bcryptjs';
import express from 'express';
import jwt from 'jsonwebtoken';
import { key } from "../index.mjs";
export const studentsRouter=express.Router();
studentsRouter.post('/students',async (req,res)=>{
    try{ 
        const {nom,age,filiere,email,mot_de_passe}=req.body 
        if(!nom || !age || !filiere || !email || !mot_de_passe){ 
            return res.status(400).send('tous les champs sont necessaire!'); 
        } 
        const studentsExist=await Student.find(); 
        const id = studentsExist.length?studentsExist[studentsExist.length-1].id+1:1; 
        let student={id,nom,age,filiere,email,mot_de_passe}; 
        if(studentsExist.find(s=>s.email==student.email)){ 
            return res.status(400).send('cet etudiant est exist'); 
        } 
        student['mot_de_passe']=await bcrypt.hash(student['mot_de_passe'],10); 
        const saved=new Student(student).save(); 
        return res.status(201).send({message:'etudiant est ajouté avec success'}) 
    }catch(err){ console.log(err);
     } 
})

studentsRouter.post('/login',async (req,res)=>{
    const {email,mot_de_passe}=req.body;
    if(!email || !mot_de_passe){
        return res.status(400).send('bad request');
    }
    const student= await Student.findOne({email});
    if(!student || !await bcrypt.compare(mot_de_passe,student.mot_de_passe)){
        return res.status(404).send('email ou mot de passe incorrecte')
    }else{
        const token= jwt.sign({id:student._id},key,{expiresIn:'120h'})
        return res.status(200).send({
            message:'logged in',
            token
        })

    }
    

})