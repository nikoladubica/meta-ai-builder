const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');
const { exportToXLSX, exportToCSV } = require('../services/exportService');

router.post('/', authMiddleware, async (req, res) => {
  const { format, ids } = req.body; // ids is optional for bulk or single export

  try {
    let query = 'SELECT meta_title, meta_description, h1, body_md, created_at FROM generations WHERE user_id = ?';
    let params = [req.user.id];

    if (ids && ids.length > 0) {
      query += ' AND id IN (?)';
      params.push(ids);
    }

    const [rows] = await pool.query(query, params);

    if (format === 'xlsx') {
      const buffer = exportToXLSX(rows);
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=seo_generations.xlsx');
      return res.send(buffer);
    } else if (format === 'csv') {
      const csv = await exportToCSV(rows);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=seo_generations.csv');
      return res.send(csv);
    } else {
      return res.json(rows);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
