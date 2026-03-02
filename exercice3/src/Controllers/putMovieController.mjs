import { Movie } from '../Models/MoviesModel.mjs';
import express from 'express';
export const moviesRouter2=express.Router();
moviesRouter2.put('/movies/:id',async (req,res)=>{
    try{
        const {id}=req.params;
        const {titre,realisateur,annee,genre}=req.body;
        const movie=await Movie.findOneAndUpdate({id:id},{titre,realisateur,annee,genre},{new:true});
        if(!movie){ 
            return res.status(404).send('movie not found');
        }
        res.status(200).send({
            msg:'movie updated successfuly',
            movie
        });
    }catch(err){
        console.log(err);
        
    }
    
})