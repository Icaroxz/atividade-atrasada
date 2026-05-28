import express from 'express';
import path from "path";
import cors from 'cors';
import produtoRoutes from './routes/product.routes.js'
import categoriaRoutes from './routes/category.routes.js'
import ImageRoutes from "./routes/Image.routes.js"
import errorHandler from './middleware/errorHandler.js';


const app = express();

app.use (cors());
app.use(express.json());
app.use("/uploads", express.static(path.resolve("uploads")))

app.use("/produtos", produtoRoutes);
app.use("/categorias", categoriaRoutes);
app.use("/images", ImageRoutes)

app.use(errorHandler);

export default app;