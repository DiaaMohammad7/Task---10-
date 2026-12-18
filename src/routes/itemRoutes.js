import { Router } from 'express';
import { upload } from '../middlewares/upload.js';
import { createItem,listItems,getItem,updateItem,removeItem } from '../controllers/itemController.js';
const router=Router();
router.route('/').get(listItems).post(upload.single('file'),createItem);
router.route('/:id').get(getItem).patch(upload.single('file'),updateItem).delete(removeItem);
export default router;
