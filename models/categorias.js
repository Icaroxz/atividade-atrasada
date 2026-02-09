import pool from '../database/connection.js';

async function getAllCategory() {
    const [Rows] = await pool.query('SELECT * FROM categorias');
    return Rows;
}

async function createCategory(categoria) {
    const { nome, descricao } = categoria;
    console.log(nome, descricao)
    const [result] = await pool.query(`
        INSERT INTO categorias (nome, descricao)
        VALUES (?, ?)
    `, [nome, descricao]);

    return result.insertId
}

async function updateCategory(id, categoria) {
    const { nome, descricao } = categoria;

    const [results] = await pool.query(`
        UPDATE categorias SET
            nome = ?,
            descricao = ?
        WHERE id =?
        `, [nome, descricao, id]);

    return results.affectedRows;
}

async function deleteCategory(id) {
    const [result] = await pool.query(
        'DELETE FROM categorias WHERE id = ?',
        [id]
    );

    return result.affectedRows;
}

export default {
    getAllCategory,
    createCategory,
    updateCategory,
    deleteCategory
};