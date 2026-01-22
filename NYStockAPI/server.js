const express = require('express');
const sql = require('mssql');

const app = express();
const PORT = 3000;

// =====================================
// SQL SERVER CONNECTION CONFIG
// =====================================
const dbConfig = {
    user: 'YCF',
    password: 'SYCF',
    server: 'navkar.fortiddns.com',          // machine name ONLY
    database: 'SMDimNY',
    port: 14430,             // <-- USE YOUR ACTUAL PORT
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};


// =====================================
// GET API – CALL STORED PROCEDURE
// =====================================
app.get('/stock', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool
            .request()
            .execute('A_StockAPIDet');

        res.json({
            success: true,
            count: result.recordset.length,
            data: result.recordset
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});


// =====================================
// START SERVER
// =====================================
app.listen(PORT, () => {
    console.log(`✅ API running at http://localhost:${PORT}/stock`);
});
