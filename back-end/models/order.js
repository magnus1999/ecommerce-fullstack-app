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
        //Copying name, email and address fields are against 3nf 
        //but since I want to be able to soft delete and anonymize users
        //I will copy the user data so that the user information is not lost
        FirstName: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
        },
        LastName: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
        },
        Email: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
        },
        Address: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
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