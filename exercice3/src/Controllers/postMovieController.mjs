import { Movie } from "../Models/MoviesModel.mjs";
import express from 'express';
export const moviesRouter=express.Router();
moviesRouter.post('/movies',async (req,res)=>{
    try{ 
        const {titre,realisateur,annee,genre}=req.body 
        if(!titre || !realisateur || !annee || !genre){ 
            return res.status(400).send('tous les champs sont necessaire!'); 
        } 
        const moviesExist=await Movie.find(); 
        const id = moviesExist.length?moviesExist[moviesExist.length-1].id+1:1; 
        let movie={id,titre,realisateur,annee,genre}; 
        if(moviesExist.find(m=>m.titre==movie.titre && m.realisateur==movie.realisateur && m.annee==movie.annee && m.genre==movie.genre)){ 
            return res.status(400).send('movie already exists'); 
        } 
        const saved=new Movie(movie).save(); 
        return res.status(201).send({message:'movie added successfuly',saved});
    }catch(err){ console.log(err);
     } 
})
