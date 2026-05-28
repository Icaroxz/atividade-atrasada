import Produto from "../models/ProductModel.js";
import produtoRepository from "../repositories/ProductRepository.js";
import CategoryRepository from "../repositories/CategoryRepository.js";
import { validarCamposObrigatorios, validarPreco, validarEstoque } from "../validators/product.validator.js";
import ProductRepository from "../repositories/ProductRepository.js";

class ProductService{
    async listar() {
        return await produtoRepository.getAll();
    }

    async criarProduto(data) {
        validarCamposObrigatorios(data);
        validarPreco(data);
        validarEstoque(data);

        console.log(data);
        let categoria = await CategoryRepository.getById(data.categoria_id);
        
        if (!categoria) {
            throw new Error("Categoria não existe!")
        }

        if(categoria.status === 0){
            throw new Error("Não é posssível cadastrar produto em categoria desativada!")
        }

        if(data.destaque ){
            const totalDestaque = await produtoRepository.countDestaque();

            if (totalDestaque >= 5){
                throw new Error("Limite os produtos em destaque foi atingido!")
            }
        }

        // Model --> Cuida da estrutura dos dados
        const produto = new Produto(data);

        // Repository --> Cuida do banco (INSERT, UPDATE, SELECT)
        return await produtoRepository.createProduct(produto);
    }

    async atualizar(id, data){
        if (!id) {
            throw new Error("ID do Produto é obrigatório")
        }

        const produtoAtual = await produtoRepository.getById(id);

        if(!produtoAtual) {
            throw new Error("Produto não encontrado!")
        }

        if (data.categoria_id) {
            const categoria = await ProductRepository.getById(data.categoria_id)

            if (!categoria || categoria.status === 0){
                throw new Error("Categoria inválida ou desativada!")
            }
        }

        validarCamposObrigatorios(data);
        validarPreco(data);
        validarEstoque(data);

        if(data.destaque && !produtoAtual.destaque){
            const totalDestaque = await produtoRepository.countDestaque();

            if (totalDestaque >= 5) {
                throw new Error("Limite de produtos em destaque foi atingido!")
            }
        }

        // Model --> Cuida da estrutura dos dados
        const produto = new Produto(data);

        // Repository --> Cuida do banco (INSERT, UPDATE, SELECT)
        return await produtoRepository.createProduct(id, produto);
    }

    async deletar(id){
        if (!id) {
            throw new Error("ID do Produto é obrigatório")
        }

        return await produtoRepository.deleteProduct(id)
    }
}

export default new ProductService();