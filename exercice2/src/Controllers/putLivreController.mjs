import { Book } from "../Models/LivresModel.mjs";
import express from 'express';
export const livresRouter2=express.Router();
livresRouter2.put('/books/:id',async (req,res)=>{
    try{
        const {id}=req.params;
        const {titre,auteur,annee}=req.body;
        const book=await Book.findOneAndUpdate({id:id},{titre,auteur,annee},{new:true});
        if(!book){ 
            return res.status(404).send('book not found');
        }
        res.status(200).send({
            msg:'book updated successfuly',
            book
        });
    }catch(err){console.log(err);
    }
    
})