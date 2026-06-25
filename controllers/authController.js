const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {

        const { fullname, email, password } = req.body;

        const existingUser = await db.query(
            'SELECT * FROM users WHERE email=$1',
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await db.query(
            `INSERT INTO users(fullname,email,password,role)
             VALUES($1,$2,$3,$4)
             RETURNING *`,
            [fullname, email, hashedPassword, 'CLIENT']
        );

        res.status(201).json(user.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json(error.message);
    }
};

exports.login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const result = await db.query(
            'SELECT * FROM users WHERE email=$1',
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const user = result.rows[0];

        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {
            return res.status(400).json({
                message: 'Wrong password'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            user
        });

    } catch (error) {
        console.error(error);
        res.status(500).json(error.message);
    }
};