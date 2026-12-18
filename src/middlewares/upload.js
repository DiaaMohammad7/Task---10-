import multer from 'multer';
import { HttpError } from '../services/validation.js';
export const upload = multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024,files:1,fields:2,fieldSize:8192,parts:4},fileFilter:(_req,file,cb)=>{
 if(!['image/jpeg','image/png','image/webp'].includes(file.mimetype)) return cb(new HttpError(415,'Only JPEG, PNG and WebP allowed'));
 cb(null,true);
}});
