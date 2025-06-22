class CategoryService {
  constructor(db) {
    this.client = db.sequelize;
    this.Category = db.Category;
  }

    async create(name) {
        return await this.Category.create({
        Name: name,
        });
    }

    async getAll() {
        return await this.Category.findAll();
    }

    async getOne(id) {
        return await this.Category.findOne({ where: { id }});
    }

    async getOneByName(name) {
        return await this.Category.findOne({ where: { Name: name } });
    }

    async update(id, data) {
        const category = await this.Category.findOne({ where: { id } });
        if (!category) return null;

        return category.update({
            Name: data.Name
        });
    }

    async softDelete(id) {
        const category = await this.Category.findOne({ where: { id } });
        if (!category) return null;

        return category.update({
            IsDeleted: true
        });
    }

    async restore(id) {
        const category = await this.Category.findOne({ where: { id, IsDeleted: true } });
        if (!category) return null;

        return category.update({
            IsDeleted: false
        });
    }
}

module.exports = CategoryService;