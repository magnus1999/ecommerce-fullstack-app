module.exports = (sequelize, Sequelize) => {
    const Product = sequelize.define('Product', {
        Name: Sequelize.DataTypes.STRING,
        Description: Sequelize.DataTypes.STRING,
        Price: Sequelize.DataTypes.INTEGER,
        DateAdded: {
            type: Sequelize.DataTypes.DATE,
            defaultValue: Sequelize.DataTypes.NOW
        },
        ImgUrl: Sequelize.DataTypes.STRING,
        Quantity: Sequelize.DataTypes.INTEGER,
        IsDeleted: {
            type: Sequelize.DataTypes.BOOLEAN,
            defaultValue: false
        },
        BrandId: {
            type: Sequelize.DataTypes.INTEGER,
            references: {
                model: 'Brands',
                key: 'id'
            }
        },
        CategoryId: {
            type: Sequelize.DataTypes.INTEGER,
            references: {
                model: 'Categories',
                key: 'id'
            }
        }
    }, {
        timestamps: true
    });
    Product.associate = (models) => {
        Product.belongsTo(models.Brand, {
            foreignKey: 'BrandId',
            as: 'brand'
        });
        Product.belongsTo(models.Category, {
            foreignKey: 'CategoryId',
            as: 'category'
        });
        Product.hasMany(models.OrderItem, {
            foreignKey: 'ProductId',
            as: 'orderItems'
        });
    }
    
    return Product;
}