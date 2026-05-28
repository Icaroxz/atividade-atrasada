import pool from "../database/connection.js";

class Category {
    async getById(id) {
    const [rows] = await pool.query('SELECT * FROM Categorias WHERE id = ?', [id]);
    return rows[0];
}

async updateStatus(id, status) {
    const [rows] = await pool.query('UPDATE categoria SET status = ? WHERE id = ?', [status, id]);
    return rows;
}

async getAllCategoria() {
    const [rows] = await pool.query('SELECT * FROM Categorias');
    return rows;
}

async createCategoria(Categorias) {
    const{
       nome,
       descricao
    } =  Categorias

    const [result] = await pool.query(`INSERT INTO Categorias
        (nome, descricao
        ) VALUES (?, ?)`, 
        [ 
         nome, 
         descricao 
        ]
    )
     
    return result.insertId;
}

async updateCategoria(id, Categorias) {
    const{
        nome, 
        descricao
    } = Categorias

    const [result] = await pool.query(`UPDATE Categorias SET
        nome = ?,
        descricao = ?
        WHERE id = ?
        `,[
        nome,
        descricao,
        id
    ])
    
        return result.affectedRows

}

async deleteCategoria(id) {
    const [result] = await pool.query("DELETE FROM Categorias WHERE id = ?", [id])

    return result.affectedRows
    }
}

export default new Category()