module.exports = (sequelize, Sequelize) => {
    const Category = sequelize.define('Category', {
        Name: Sequelize.DataTypes.STRING,
        IsDeleted: {
            type: Sequelize.DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        timestamps: false
    });
    Category.associate = (models) => {
        Category.hasMany(models.Product, {
            foreignKey: 'CategoryId',
            as: 'products'
        });
    }
    return Category;
}