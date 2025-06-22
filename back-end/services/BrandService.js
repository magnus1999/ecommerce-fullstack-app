class BrandService {
    constructor(db) {
        this.client = db.sequelize;
        this.Brand = db.Brand;
    }


    async create(name) {
        return await this.Brand.create({
            Name: name
        });
    }

    async getOne(id) {
        return await this.Brand.findOne({ where: { id } });
    }

    async getOneByName(name) {
        return await this.Brand.findOne({ where: { Name: name } });
    }

    async getAll() {
        return await this.Brand.findAll();
    }

    async update(id, data) {
        const brand = await this.Brand.findOne ({ where: { id } });
        if (!brand) return null;

        return brand.update({
        Name: data.Name
        });
    }

    async softDelete(id) {
        const brand = await this.Brand.findOne({ where: { id } });
        if (!brand) return null;

        return brand.update({
            IsDeleted: true
        });
    }

    async restore(id) {
        const brand = await this.Brand.findOne({ where: { id, IsDeleted: true } });
        if (!brand) return null;

        return brand.update({
            IsDeleted: false
        });
    }
}

module.exports = BrandService;
