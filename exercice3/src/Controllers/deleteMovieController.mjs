import { Movie } from "../Models/MoviesModel.mjs";
import express from 'express';
export const moviesRouter3=express.Router();
moviesRouter3.delete('/movies/:id',async (req,res)=>{
    try{
        const {id}=req.params;
        const movie=await Movie.findOneAndDelete({id:id});
        if(!movie){ 
            return res.status(404).send('movie not found');
        }
        return res.status(200).send({
            msg:'movie deleted successfuly'
        });
    }catch(err){console.log(err);
    }
    
})