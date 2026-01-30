require("dotenv").config();
const { Pool } = require("pg")

const pool = new Pool({
    host: process.env.PGHOST,
    user: process.env.PGUSTER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE
}

);



module.exports = pool;