import express from 'express';
import categoriasController from '../controllers/CategoryController.js'

const router = express.Router();

router.get("/", categoriasController.index)
router.post("/", categoriasController.store)
router.put("/:id", categoriasController.update)
router.delete("/:id", categoriasController.destroy)

export default router;