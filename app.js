import express from 'express';
import ProdutosRoutes from './routes/ProdutosRoutes.js'
import categoriaRoutes from './routes/categoriaRoutes.js';

const app = express();
app.use(express.json());

http://localhost:3000/produtos
app.use("/categoria", categoriaRoutes);

http://localhost:3000/categoria
app.use("/produto", ProdutosRoutes);

export default app;