module.exports = (sequelize, Sequelize) => {
    const User = sequelize.define('User', {
    
    FirstName: {
        type: Sequelize.DataTypes.STRING, 
        allowNull: false
    },
    LastName: { 
            type: Sequelize.DataTypes.STRING, 
            allowNull: false
    },
    Username: { 
        type: Sequelize.DataTypes.STRING, 
        allowNull: false, 
        unique: true 
    },
    Email: { 
            type: Sequelize.DataTypes.STRING, 
            allowNull: false, 
            unique: true
    },
    EncryptedPassword: { 
        type: Sequelize.DataTypes.BLOB, 
        allowNull: false 
    },
    Salt: {
        type: Sequelize.DataTypes.BLOB, 
        allowNull: false 
    },
    Address: {
            type: Sequelize.DataTypes.STRING, 
            allowNull: false
    },
    PhoneNumber: { 
        type: Sequelize.DataTypes.STRING, 
        allowNull: false
    }, 

    RoleId: { 
        type: Sequelize.DataTypes.INTEGER, 
        allowNull: false 
    },
    MembershipId: { 
        type: Sequelize.DataTypes.INTEGER, 
        allowNull: false
    },
    IsDeleted: { 
        type: Sequelize.DataTypes.BOOLEAN, 
        defaultValue: false 
    }
    },{
        timestamps: false
    });
    User.associate = function(models){
        User.belongsTo(models.Membership, {
            foreignKey: 'MembershipId',
            as: 'membership'
        });
        User.belongsTo(models.Role, {
            foreignKey: 'RoleId',
            as: 'role'
        });
        User.hasMany(models.Order, {
            foreignKey: 'UserId',
            as: 'order'
        });
        User.hasOne(models.Cart, {
            foreignKey: 'UserId',
            as: 'cart'
        });
    };
  
    return User;
  }