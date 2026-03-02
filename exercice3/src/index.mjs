import express from 'express';
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import { moviesRouter } from './Controllers/postMovieController.mjs';
import { moviesRouter1 } from './Controllers/getMoviesController.mjs';
import { moviesRouter2 } from './Controllers/putMovieController.mjs';
import { moviesRouter3 } from './Controllers/deleteMovieController.mjs';
dotenv.config();
const port=process.env.PORT;
const db=process.env.DB;
const app= new express();
app.use(express.json());

app.use('/POST',moviesRouter);
app.use('/GET',moviesRouter1);
app.use('/PUT',moviesRouter2);
app.use('/DELETE',moviesRouter3);

app.listen(port,()=>{
    console.log(`server is start on port ${port}`);
})

mongoose.connect(db)
.then( async ()=>{
    console.log("database is connected")
})
export const key=process.env.KEY
