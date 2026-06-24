const { Product, Category, User } = require('../models');
const sequelize = require('../config/database');

exports.getStats = async (req, res) => {
    try {
        const [totalProducts, totalCategories, totalUsers] = await Promise.all([
            Product.count(),
            Category.count(),
            User.count(),
        ]);

        const productsByCategory = await Category.findAll({
            attributes: [
                'id',
                'nombre',
                [sequelize.fn('COUNT', sequelize.col('Products.id')), 'productCount'],
            ],
            include: [{ model: Product, attributes: [] }],
            group: ['Category.id', 'Category.nombre'],
        });

        const totalValue = await Product.sum('precio');

        res.json({
            success: true,
            message: 'Estadísticas obtenidas correctamente',
            data: {
                totalProducts,
                totalCategories,
                totalUsers,
                totalValue: totalValue || 0,
                productsByCategory: productsByCategory.map((c) => ({
                    id: c.id,
                    nombre: c.nombre,
                    productCount: Number(c.get('productCount')),
                })),
            },
        });
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener estadísticas',
            data: null,
        });
    }
};
