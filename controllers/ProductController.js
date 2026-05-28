import ProductService from "../services/ProductService.js";

class productController {
  async index(req, res, next) {
    try {
      const produtos = await ProductService.listar();
      res.json(produtos);
    } catch (error) {
      console.log(error);
      // next() --> normalmente ele é chamado para passar para o proximo middleware ou rota
      next(error); // next() -->  função que vamos utilizar para chamar o errorHandler
    }
  }

  async store(req, res, next) {
    try {
      await ProductService.criarProduto(req.body);
      res.status(201).json({ message: "Produto cadastrado com sucesso!" });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;

      await ProductService.atualizar(id, req.body);
      res.status(201).json({ message: "Produto atualizado com sucesso!" });
    } catch (error) {
      next(error);
    }
  }

  async destroy(req, res, next) {
    try {
      const { id } = req.params;

      await ProductService.deletar(id);
      res.status(200).json({ message: "Produto removiso com sucesso!" });
    } catch (error) {
      next(error);
    }
  }
}

export default new productController();