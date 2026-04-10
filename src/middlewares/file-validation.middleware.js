import { BadRequestException } from "../common/index.js";
import fs from "node:fs";
import {fileTypeFromBuffer} from "file-type";


export const fileValidation=async (req,res,next)=>{
    const filePath =req.file.path;

    const buffer = fs.readFileSync(filePath)

    const type =await fileTypeFromBuffer(buffer);

    const allowedTypes=["image/jpeg","image/png"];

    if(!type || !allowedTypes.includes(type.mime)){
        
        fs.unlinkSync(filePath);

        throw new BadRequestException("Invalid file type");
    }
    return next();
}