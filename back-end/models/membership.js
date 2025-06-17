module.exports = (sequelize, Sequelize) => {
    const Membership = sequelize.define('Membership', {
        Name: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
        },
        Discount: {
            type: Sequelize.DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        timestamps: false
    });
    Membership.associate = (models) => {
        Membership.hasMany(models.User, {
            foreignKey: 'MembershipId',
            as: 'users'
        });
    }
    return Membership;
}