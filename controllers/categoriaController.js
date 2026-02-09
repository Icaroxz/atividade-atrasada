import categoria from '../models/categorias.js';

async function index(req, res) {
  try { 
    const categorias = await categoria.getAllCategory();
    return res.json(categorias);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "erro ao buscar categoria!" });
  }
}

async function store(req, res) {
  try { 
    const categorias = req.body;

    await categoria.createCategory(categorias);
    res.status(201).json({ message: "categoria cadastrada com sucesso!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "erro ao criar categoria!", });
  }
}

async function update(req, res) {
  try { 
    const { id } = req.params;
    const categorias = req.body;

    await categoria.updateCategory(id, categorias);
    res.status(200).json({ message: "categoria atualizada com sucesso!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "erro ao atualizar categoria!" });
  }
}

async function destroy(req, res) {
  try { 
    const { id } = req.params;

    await categoria.deleteCategory(id);
    res.status(200).json({ message: "categoria removida com sucesso!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "erro ao remover categoria!" });
  }
}

export default { index, store, update, destroy };