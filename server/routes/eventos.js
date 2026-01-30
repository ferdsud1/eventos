const express = require ("express");
const router= express.Router();
const pool= require('../db');

router.get("/", async(req, res)=>{
    try {
        const resultado = await pool.query('SELECT * FROM eventos ORDER BY data_evento ASC');
        res.json(resultado.rows);
    } catch(err) {
        res.status(500).json({erro:"ERRO ao buscar eventos", err: err.message});
    
    }
})

router.post("/", async(req, res)=>{
    const {titulo, data_evento, local_evento, id_usuario} = req.body;
     try {
        const query = `INSERT INTO eventos
        (titulo, data_evento, local_evento, id_usuario);
        VALUES ($1, $2, $3, $4)
        RETURNING*;`
        const valores=[titulo, data_evento, local_evento, id_usuario];
        const resultado= await pool.query(query, valores);
         res.status(201).json(resultado.rows[0]);
     }catch (err) {
        res.status(500).json({
            erro:"ERRO ao salvar evento"});
        }
        });
        
        module.exports = router;
    