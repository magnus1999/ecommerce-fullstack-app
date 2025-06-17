module.exports = (sequelize, Sequelize) => {
    const Order = sequelize.define('Order', {
        UserId: {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            }
        },
        OrderNumber: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        TotalPrice: {
            type: Sequelize.DataTypes.DECIMAL(10, 2),
            defaultValue: 0.00
        },
        StatusId: {
        type: Sequelize.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Statuses',
            key: 'id'
        }
    }
    }, {
        timestamps: true   
    });
    Order.associate = (models) => {
        Order.belongsTo(models.User, {
            foreignKey: 'UserId',
            as: 'user'
        });
        Order.hasMany(models.OrderItem, {
            foreignKey: 'OrderId',
            as: 'orderItems'
        });
        Order.belongsTo(models.Status , {
            foreignKey: 'StatusId',
            as: 'status'
        });
    }
    return Order;
}