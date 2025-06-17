module.exports = (sequelize, Sequelize) => {
    const OrderItem = sequelize.define('OrderItem', {
        OrderId: {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Orders',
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
        Name: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
        },
        Brand: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
        },
        Quantity: {
            type: Sequelize.DataTypes.INTEGER,
            defaultValue: 1
        },
        Price: {
            type: Sequelize.DataTypes.FLOAT,
            allowNull: false
        }
    }, {
        timestamps: false
    });
    OrderItem.associate = (models) => {
        OrderItem.belongsTo(models.Order, {
            foreignKey: 'OrderId',
            as: 'order'
        });
    }
    return OrderItem;
}