import express from 'express';
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import { studentsRouter } from './Controllers/postStudentController.mjs';
import { studentsRouter1 } from './Controllers/getStudentsController.mjs';
import { studentsRouter2 } from './Controllers/putStudentController.mjs';
import { studentsRouter3 } from './Controllers/deleteStudentsController.mjs';
dotenv.config();
const port=process.env.PORT;
const db=process.env.DB;
const app= new express();
app.use(express.json());

app.use('/POST',studentsRouter);
app.use('/GET',studentsRouter1);
app.use('/PUT',studentsRouter2);
app.use('/DELETE',studentsRouter3);

app.listen(port,()=>{
    console.log(`server is start on port ${port}`);
})

mongoose.connect(db)
.then( async ()=>{
    console.log("database is connected")
})
export const key=process.env.KEY
