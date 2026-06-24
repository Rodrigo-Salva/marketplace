require('dotenv').config();
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');
const { User } = require('../models');

async function seedAdmin() {
    const email = process.env.SEED_ADMIN_EMAIL;
    const password = process.env.SEED_ADMIN_PASSWORD;

    if (!email || !password) {
        console.error('SEED_ADMIN_EMAIL y SEED_ADMIN_PASSWORD son requeridos en .env');
        process.exit(1);
    }

    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: true });

        const hashedPassword = await bcrypt.hash(password, 10);
        const [admin, created] = await User.findOrCreate({
            where: { email },
            defaults: {
                name: 'Administrador',
                email,
                password: hashedPassword,
                role: 'ADMIN'
            }
        });

        if (!created) {
            await admin.update({ password: hashedPassword, role: 'ADMIN' });
            console.log(`Usuario ADMIN actualizado: ${email}`);
        } else {
            console.log(`Usuario ADMIN creado: ${email}`);
        }

        process.exit(0);
    } catch (error) {
        console.error('Error al crear el usuario ADMIN:', error);
        process.exit(1);
    }
}

seedAdmin();
