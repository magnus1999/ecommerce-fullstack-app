class UserService {
    constructor(db, cartService){
        this.db = db;
        this.client = db.sequelize;
        this.User = db.User;

        this.cartService = cartService;
    }


    async create(firstname, lastname, username, email, password, salt, address, phone, roleId = 2) {
        const t = await this.client.transaction();
        try {
        const user = await this.User.create({
          FirstName: firstname,
          LastName: lastname,
          Username: username,
          Email: email,
          EncryptedPassword: password,
          Salt: salt,
          Address: address,
          PhoneNumber: phone,
          RoleId: roleId,
          MembershipId: 1
        }, { transaction: t });

        await this.cartService.createCart(user.id, t);

        await t.commit();
        return user;
      } catch (error) {
        await t.rollback();
        throw error;
      }
    }


   async getOneByEmail(email) {
      return await this.User.findOne({
          where: { Email: email },
          attributes: {
          exclude: ['EncryptedPassword', 'Salt', 'RoleId', 'MembershipId']
      },
        include: [ 
        {
            model: this.db.Role,
            as: 'role',
            attributes: ['Role']
    },
    {
      model: this.db.Membership,
      as: 'membership',
      attributes: ['Name', 'Discount']
    }
  ]
  });
}

    async getOneByUsername(username) {
        return await this.User.findOne({
            where: { Username: username },
            attributes: {
              exclude: ['EncryptedPassword', 'Salt', 'RoleId', 'MembershipId']
            },
            include: [ 
            {
              model: this.db.Role,
              as: 'role',
              attributes: ['Role']
            },
            {
              model: this.db.Membership,
              as: 'membership',
              attributes: ['Name', 'Discount']
            }
          ] 
        });
    }

async getOneLogin(where) {
  return await this.User.findOne({
    where,
    attributes: ['id', 'Username', 'Email', 'Salt', 'EncryptedPassword'],
    include: [
      {
        model: this.db.Role,
        as: 'role',
        attributes: ['Role']
      }
    ]
  });
}


// This is the original version of getOneLogin, commented out for reference

//     async getOneLogin({ email, username }) {
//   const where = email ? { Email: email } : { Username: username };

//   return await this.User.findOne({
//     where,
//     attributes: ['id', 'Username', 'Email', 'Salt', 'EncryptedPassword'],
// include: [
//     {
//       model: this.db.Role,
//       as: 'role',
//       attributes: ['Role']
//     }
//   ]
//   });
// }

    async getOneById(id) {
  return this.User.findOne({
    where: { id },
    include: {
      model: this.db.Membership,
      as: 'membership'
    }
  });
}

    async getAll() {
	    return this.User.findAll({
		  attributes: {
        exclude: ['EncryptedPassword', 'Salt', 'RoleId', 'MembershipId']
      },
		  include: [
        {
				  model: this.db.Role,
				  as: 'role',
				  attributes: ['Role']
			  },
			  {
				  model: this.db.Membership,
				  as: 'membership',
				  attributes: ['Name', 'Discount']
			  }
		  ]
	  });
    }

    async update(email, data) {
      const user = await this.User.findOne({ where: { Email: email } });
      if (!user) return null;

      if(data.Email && data.Email !== email) {
        throw new Error('Updating email is not allowed.');
      }

        await user.update({
            FirstName: data.firstname,
            LastName: data.lastname,
            Address: data.address,
            Phone: data.phone
        });

        return await this.getOneByEmail(email);
    }


    async delete(email) {
        const user = await this.User.findOne({ where: { Email: email } });
        if (!user) return null;

        return user.destroy();
    }

    async getTotalItems(id) {
        const [result] = await this.client.query(`
            SELECT SUM(oi.Quantity) AS totalItems
            FROM Orders o
            JOIN OrderItems oi ON o.id = oi.OrderId
            WHERE o.UserId = :userId`,
            {
                replacements: { userId: id },
                type: this.client.QueryTypes.SELECT
            });

        return result.totalItems || 0;
    }

    async getMembershipStatus(id) {
        const user = await this.User.findOne({
            where: { id },
            include: [
                {
                    model: this.db.Membership,
                    as: 'membership'
                }
            ]
        });

        if (!user) return null;

        return {
            userId: user.id,
            membership: user.membership.Name
        };
    }

    async updateMembershipStatus(id) {
        const totalItems = await this.getTotalItems(id);


        let newMembershipId = 1;
        let newMembershipName = 'Bronze';

        if (totalItems >= 30) {
            newMembershipId = 3;
            newMembershipName = 'Gold';
        } else if (totalItems >= 15) {
            newMembershipId = 2;
            newMembershipName = 'Silver';
        }

        const user = await this.User.findOne({ where: { id } });
        if (!user) return "User not found";

        if (user.MembershipId !== newMembershipId) {
          user.MembershipId = newMembershipId;
          await user.save();
    }

        return {
          userId: user.id,
          totalItems,
          newMembership: newMembershipName,
        };
    }


}

module.exports = UserService;