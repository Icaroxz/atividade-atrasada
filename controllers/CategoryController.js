import categoriaService from '../services/CategoryService.js';

class CategoriaGeral {
    async index(req,res, next) {
    try {
        const categorias = await categoriaService.getAll();
        return res.json(categorias)
    } catch (error) {
        next(error)
    }
}

async store(req, res, next) {
    try {
        const categoria = req.body;

        await categoriaService.createCategorias(categoria);
        res.status(201).json({ message: "Categoria cadastrada com sucesso"})
    } catch (error) {
        next(error)
    }
}

async update(req, res, next) {
    try {
        const { id } = req.params;
        const categoria = req.body;

        await categoriaService.updateCategorias(id, categoria)
        res.status(201).json({ message: "Categoria atualizada com sucesso!"})
    } catch (error) {
        next(error)
    }
}

async destroy(req, res, next) {
    try {
        const { id } = req.params
  
    await categoriaService.delete(id);
        res.status(200).json({ message: "Categoria removida com sucesso!" })
    } catch (error) {
        next(error)
        }
    }
}
export default new CategoriaGeral()
