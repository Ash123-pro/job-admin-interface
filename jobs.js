const express = require('express');
const { body, validationResult } = require('express-validator');
const pool = require('../db');

const router = express.Router();


router.get('/', async (req, res) => {
  try {
    const { title, location, jobType, salaryMin, salaryMax } = req.query;
    let sql = 'SELECT * FROM jobs WHERE 1=1';
    const params = [];

    if (title) { sql += ' AND title LIKE ?'; params.push(`%${title}%`); }
    if (location) { sql += ' AND location LIKE ?'; params.push(`%${location}%`); }
    if (jobType) { sql += ' AND job_type = ?'; params.push(jobType); }
    if (salaryMin) { sql += ' AND (salary_min IS NOT NULL AND salary_min >= ?)'; params.push(Number(salaryMin)); }
    if (salaryMax) { sql += ' AND (salary_max IS NOT NULL AND salary_min <= ?)'; params.push(Number(salaryMax)); }

    sql += ' ORDER BY created_at DESC LIMIT 100'; // basic limit for safety

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});



router.post(
  '/',
  [
    body('title').isLength({ min: 2 }).withMessage('Title required'),
    body('company').isLength({ min: 2 }).withMessage('Company required'),
    body('location').notEmpty().withMessage('Location required'),
    body('job_type').isIn(['Full-time','Part-time','Contract','Internship']),
    body('salary_min').optional().isInt({ min: 0 }),
    body('salary_max').optional().isInt({ min: 0 }),
    body('application_deadline').optional().isISO8601().toDate()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const {
      title, company, location, job_type,
      salary_min, salary_max, salary_range,
      description, requirements, responsibilities, application_deadline
    } = req.body;

    try {
      const sql = `INSERT INTO jobs
        (title, company, location, job_type, salary_min, salary_max, salary_range, description, requirements, responsibilities, application_deadline)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

      const params = [
        title, company, location, job_type,
        salary_min || null, salary_max || null,
        salary_range || null, description || null,
        requirements || null, responsibilities || null,
        application_deadline || null
      ];

      const [result] = await pool.query(sql, params);
      const [rows] = await pool.query('SELECT * FROM jobs WHERE id = ?', [result.insertId]);
      res.status(201).json(rows[0]);
    } catch (err) {
       console.error("DB Error:", err.sqlMessage || err.message, err);
     
      res.status(500).json({ error: 'DB error' });
    }
  }
);

module.exports = router;