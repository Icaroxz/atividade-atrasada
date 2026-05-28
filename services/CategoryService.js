import Categorias from "../models/CategoryModel.js"
import produtoRepository from "../repositories/ProductRepository.js";
import categoryRepository from "../repositories/CategoryRepository.js";
import CategoryRepository from "../repositories/CategoryRepository.js";

class CategoryService {
  async getAllCategories() {
    return await categoryRepository.getAllCategoria();
  }
  async createCategory(dados) {
    return await CategoryRepository.createCategoria(dados);
  }
  async getById(id) {
    return await CategoryRepository.getById(id)
  }
  async updateCategory(id, dados) {
    return await CategoryRepository.updateCategoria(id,dados);
  }
  async desativar(id) {
    if (!id || isNaN(id)) {
      throw new Error("ID da categoria é obrigatório!");
    
    }
    const categoria = Categorias.getById(id);

    if(!categoria) {
        throw new Error("Categoria não encontrada!");
    }

    await Categorias.updateStatus(id, 0);

    await produtoRepository.desativarPorCategoria(id)

    return {message: "Categoria e produto desativados com sucesso!"}
  }

  async delete(id) {
    if (!id || isNaN(id)) {
      throw new Error ("Não é possivel excluir categoria com produtos vinvulados")
    }

    return await categoryRepository.deleteCategoria(id);
  }
}

export default new CategoryService()