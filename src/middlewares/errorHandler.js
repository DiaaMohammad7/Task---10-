import multer from 'multer';
import { HttpError } from '../services/validation.js';
export const errorHandler=(err,_req,res,next)=>{
 if(res.headersSent) { next(err); return; }
 if(err instanceof multer.MulterError) { res.status(err.code==='LIMIT_FILE_SIZE'?413:400).json({message:err.message}); return; }
 if(err instanceof HttpError) { res.status(err.status).json({message:err.message}); return; }
 if(err.name==='VersionError') { res.status(409).json({message:'Item changed; retry'}); return; }
 console.error(err); res.status(500).json({message:'Internal server error'});
};
