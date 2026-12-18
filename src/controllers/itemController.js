import { isValidObjectId } from 'mongoose';
import Item from '../models/Item.js';
import { uploadImage, deleteImage, cleanupImage } from '../services/fileService.js';
import { getQuote } from '../services/integrationService.js';
import { HttpError, textField } from '../services/validation.js';
async function findItem(id) {
 if(typeof id!=='string' || !isValidObjectId(id)) throw new HttpError(400,'Invalid ID');
 const item=await Item.findById(id); if(!item) throw new HttpError(404,'Item not found'); return item;
}
export async function createItem(req,res) {
 const title=textField(req.body?.title,'title',120), description=textField(req.body?.description,'description',1000);
 if(!req.file) throw new HttpError(400,'Image required');
 const extraData=await getQuote(); const image=await uploadImage(req.file);
 let item; try { item=await Item.create({title,description,...image,extraData}); } catch(e) { await cleanupImage(image.publicId); throw e; }
 req.app.get('io').emit('item_created',item); res.status(201).json(item);
}
export async function listItems(_req,res) { res.json(await Item.find().sort({createdAt:-1})); }
export async function getItem(req,res) { res.json(await findItem(req.params.id)); }
export async function updateItem(req,res) {
 const item=await findItem(req.params.id); const oldId=item.publicId;
 if(req.body?.title!==undefined) item.title=textField(req.body.title,'title',120);
 if(req.body?.description!==undefined) item.description=textField(req.body.description,'description',1000);
 const image=req.file ? await uploadImage(req.file):undefined;
 if(image) { item.fileUrl=image.fileUrl; item.publicId=image.publicId; }
 try { await item.save(); } catch(e) { if(image) await cleanupImage(image.publicId); throw e; }
 let cleanupPending=false;
 if(image) { try { await deleteImage(oldId); } catch { cleanupPending=true; console.error('Manual cleanup required:',oldId); } }
 req.app.get('io').emit('item_updated',item); res.json({...item.toObject(),cleanupPending});
}
export async function removeItem(req,res) {
 const item=await findItem(req.params.id);
 const result=await Item.deleteOne({_id:item._id,__v:item.__v});
 if(!result.deletedCount) throw new HttpError(409,'Item changed; retry');
 let cleanupPending=false; try { await deleteImage(item.publicId); } catch { cleanupPending=true; console.error('Manual cleanup required:',item.publicId); }
 req.app.get('io').emit('item_deleted',{id:item.id}); res.json({id:item.id,cleanupPending});
}
