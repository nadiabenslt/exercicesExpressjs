import jwt from 'jsonwebtoken'
import {key} from '../index.mjs';

export function authMiddlware(req,res,next){
    const authHeader=req.headers['authorization']
    const token=authHeader && authHeader.split(" ")[1]
    if(!token){
        res.status(401).send('token not found')
    }
    else{ 
        jwt.verify(token,key,(err)=>{
        if(err){
            res.status(403).send('token invalid')
        }
        next()
    })}
}