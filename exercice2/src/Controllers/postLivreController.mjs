import { Book } from "../Models/LivresModel.mjs";
import express from 'express';
export const livresRouter=express.Router();
livresRouter.post('/books',async (req,res)=>{
    try{ 
        const {titre,auteur,annee}=req.body 
        if(!titre || !auteur || !annee){ 
            return res.status(400).send('tous les champs sont necessaire!'); 
        } 
        const books=await Book.find(); 
        const id = books.length?books[books.length-1].id+1:1; 
        let book={id,titre,auteur,annee}; 
        if(books.find(i=>i.titre==book.titre && i.auteur==book.auteur && i.annee==book.annee)){ 
            return res.status(400).send('ce book deja exist'); 
        } 
        const saved=new Book(book).save(); 
        return res.status(201).send({message:'book added successfuly',book:saved}) 
    }catch(err){ console.log(err);
     } 
})
