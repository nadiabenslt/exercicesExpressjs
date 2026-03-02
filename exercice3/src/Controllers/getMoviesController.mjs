import { Movie } from "../Models/MoviesModel.mjs";
import express from 'express';

export const moviesRouter1=express.Router();
moviesRouter1.get('/movies',async (req,res)=>{
    try{
        const movies=await Movie.find();
        if(!movies){
            return res.status(404).send('no movie found');
        }
        return res.status(200).send(movies);
    }catch(err){
        console.log(err);
        
    }
    
})
moviesRouter1.get('/movies/:id',async (req,res)=>{
    try{
        const {id}=req.params;
        const movies=await Movie.find();
        const filteredMovies=movies.find((m)=>m.id==id);
        if(!filteredMovies){
            return res.status(404).send('movie not found');
        }
        return res.status(200).send(filteredMovies)
    }catch(err){
        console.log(err);
        
    }
    
})