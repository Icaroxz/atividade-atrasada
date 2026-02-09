import express from "express";
import produtoController from '../controllers/ProdutosController.js'

const router = express.Router();

router.get("/", produtoController.index);
router.post("/", produtoController.store);
router.put("/", produtoController.update);
router.delete("/", produtoController.destroy);

export default router;