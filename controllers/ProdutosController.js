import produto from '../models/produto.js';

async function index(req, res) {
  try {
    const produtos = await produto.getAllProducts();
    return res.json(produtos);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "erro ao buscar produto!" });
  }
}

async function store(req, res) {
  try {
    const produto = req.body;

    await produto.createProduct(produto);
    res.status(201).json({ message: "produto cadastrado com sucesso!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "erro ao criar produto" });
  }
}

async function update(req, res) {
  try { 
    const { id } = req.params;
    const produto = req.body;

    await produto.updateProduct(id, produto);
    res.status(200).json({ message: "produto atualizado com sucesso!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "erro ao atualizar produto!" });
  }
}

async function destroy(req, res) {
  try { 
    const { id } = req.params;

    await produto.deleteProduct(id);
    res.status(200).json({ message: "produto removido com sucesso!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "erro ao remover produto!" });
  }
}

export default { index, store, update, destroy };