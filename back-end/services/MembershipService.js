class MembershipService {
    constructor(db, Sequelize) {
        this.client = db.sequelize;
        this.Membership = db.Membership;
        this.User = db.User;
        this.Sequelize = Sequelize;
    }

    async getAll() {
        const memberships = await this.Membership.findAll({
            include: [{
                model: this.User,
                as: 'users',
                attributes: [],
                where: {IsDeleted: false},
                required: false
            }],
            attributes: [
                'id',
                'Name',
                'Discount',
                [this.Sequelize.fn('COUNT', this.Sequelize.col('users.id')), 'userCount']
            ],
            group: ['Membership.id']
        });

        return memberships;
    }
}

module.exports = MembershipService;