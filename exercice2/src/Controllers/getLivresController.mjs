import { Book } from "../Models/LivresModel.mjs";
import express from 'express';
export const livresRouter1=express.Router();

livresRouter1.get('/books',async (req,res)=>{
    try{
        const books=await Book.find();
        if(!books){
            return res.status(404).send('no books found');
        }
        return res.status(200).send(books);
    }catch(err){console.log(err);
    }
    
})
livresRouter1.get('/books/:id',async (req,res)=>{
    try{
        const {id}=req.params;
    const books=await Book.find();
    const filteredBook=books.find((student)=>student.id==id);
    if(!filteredBook){
        return res.status(404).send('book not found');
    }
    return res.status(200).send(filteredBook)
    }catch(err){console.log(err);
    }
    
})