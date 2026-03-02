import { Book } from "../Models/LivresModel.mjs";
import express from 'express';
export const livresRouter3=express.Router();
livresRouter3.delete('/books/:id',async (req,res)=>{
    try{
        const {id}=req.params;
        const book=await Book.findOneAndDelete({id:id});
        if(!book){ 
            return res.status(404).send('book not found');
        }
        return res.status(200).send({
            msg:'book deleted successfuly'
        });
    }catch(err){console.log(err);
    }
    
})