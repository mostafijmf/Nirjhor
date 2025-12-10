import express from 'express';
import { isAdmin, isLoggedIn } from '../middlewares/auth';
import { uploadMedia, getAllMedia, deleteMediaById, deleteMultipleMediaByIds } from '../controllers/mediaController';
import { mediaProcessByMulter } from '../middlewares/multer';

const mediaRouter = express.Router();

mediaRouter.post(
  '/upload',
  isLoggedIn,
  isAdmin,
  mediaProcessByMulter.array("media", 10),
  uploadMedia
);

mediaRouter.get('/', isLoggedIn, isAdmin, getAllMedia);
mediaRouter.delete('/multiple', isLoggedIn, isAdmin, deleteMultipleMediaByIds);
mediaRouter.delete('/:id', isLoggedIn, isAdmin, deleteMediaById);

export default mediaRouter;
