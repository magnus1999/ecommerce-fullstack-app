class UserService {
    constructor(db){
        this.client = db.sequelize;
        this.User = db.User;
    }


    async create(firstname, lastname, username, email, password, salt, address, phone, role = 'User', membershipName = 'Bronze') {
        const membership = await this.db.Membership.findOne({ where: { name: membershipName } });
        if (!membership) throw new Error('Membership level not found.');
      
        return await this.User.create({
          firstname,
          lastname,
          username,
          email,
          encryptedPassword: password,
          salt,
          address,
          phone,
          role,
          membershipId: membership.id
        });
      }



    async getByUsernameOrEmail(username, email) {
        return await this.db.User.findOne({
          where: {
            [this.db.Sequelize.Op.or]: [{ username }, { email }]
          }
        });
      }







}

module.exports = UserService;