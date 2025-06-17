module.exports = (sequelize, Sequelize) => {
    const CartItem = sequelize.define('CartItem', {
          CartId: {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Carts',
                key: 'id'
            }
        },
        ProductId: {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Products',
                key: 'id'
            }
        },
        Quantity: {
            type: Sequelize.DataTypes.INTEGER,
            defaultValue: 1
        }
    }, {
        timestamps: false
    });

    CartItem.associate = (models) => {
        CartItem.belongsTo(models.Product, {
            foreignKey: 'ProductId',
            as: 'product'
        });
        CartItem.belongsTo(models.Cart, {
            foreignKey: 'CartId',
            as: 'cart'
        });
    }
    return CartItem;
}