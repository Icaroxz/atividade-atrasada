import express from 'express';
import categoriaController from '../controllers/categoriaController.js';

const router = express.Router();

router.get("/", categoriaController.index)
router.post("/", categoriaController.store)
router.put("/:id", categoriaController.update)
router.delete("/:id", categoriaController.destroy)

export default router;