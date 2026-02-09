async function updateProduct(id, produto) {
    const {
        nome,
        descricao,
        preco,
        quantidade_estoque,
        status,
        destaque,
        marca,
        modelo,
        garantia_meses,
        id_categoria
    } = produto;

    const [resutls] = await pool.query(`
        UPDATE produtos SET
            nome = ?,
            descricao = ?,
            preco = ?,
            quantidade_estoque = ?,
            status = ?,
            destaque = ?,
            marca = ?,
            modelo = ?,
            garantia_meses = ?,
            id_categoria = ?
        WHERE id = ?
        `,[
            nome,
            descricao,
            preco,
            quantidade_estoque,
            status,
            destaque,
            marca,
            modelo,
            garantia_meses,
            id_categoria,
            id 
        ]);

        return resutls.affectedRows;
}