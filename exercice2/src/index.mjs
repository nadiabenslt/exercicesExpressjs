import express from 'express';
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import { livresRouter } from './Controllers/postLivreController.mjs';
import { livresRouter1 } from './Controllers/getLivresController.mjs';
import { livresRouter2 } from './Controllers/putLivreController.mjs';
import { livresRouter3 } from './Controllers/deleteLivreController.mjs';
dotenv.config();
const port=process.env.PORT;
const db=process.env.DB;
const app= new express();
app.use(express.json());

app.use('/POST',livresRouter);
app.use('/GET',livresRouter1);
app.use('/PUT',livresRouter2);
app.use('/DELETE',livresRouter3);

app.listen(port,()=>{
    console.log(`server is start on port ${port}`);
})

mongoose.connect(db)
.then( async ()=>{
    console.log("database is connected")
})
