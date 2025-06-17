module.exports = (sequelize, Sequelize) => {
    const Status = sequelize.define('Status', {
        Name: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
        }
    }, {
        timestamps: false
    });

    Status.associate = (models) => {
        Status.hasMany(models.Order, {
            foreignKey: 'StatusId',
            as: 'orders'
        });
    };

    return Status;
}