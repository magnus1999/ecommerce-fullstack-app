module.exports = (sequelize, Sequelize) => {
    const Cart = sequelize.define('Cart', {
        UserId: {
            type: Sequelize.DataTypes.INTEGER,
            references: {
                model: 'Users',
                key: 'id'
            }
        }
    }, {
        timestamps: false
    }); 

    Cart.associate = (models) => {
        Cart.belongsTo(models.User, {
            foreignKey: 'UserId',
            as: 'user'
        });
        Cart.hasMany(models.CartItem, {
            foreignKey: 'CartId',
            as: 'cartItems'
        });
    }   
    return Cart;
}