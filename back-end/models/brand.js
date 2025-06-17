module.exports = (sequelize, Sequelize) => {
    const Brand = sequelize.define('Brand', {
        Name: {
            type: Sequelize.DataTypes.STRING,
            allowNull: false
        },
        IsDeleted: {
            type: Sequelize.DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        timestamps: false
    });
    Brand.associate = (models) => {
        Brand.hasMany(models.Product, {
            foreignKey: 'BrandId',
            as: 'products'
        });
    }

    return Brand;
}