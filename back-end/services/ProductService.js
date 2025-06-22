const { where } = require("sequelize");

class ProductService {
    constructor(db) {
        this.client = db.sequelize;
        this.Product = db.Product;
    }

    async create(data) {
        const product = await this.Product.create({
            Name: data.Name,
            Description: data.Description,
            ImgUrl: data.ImgUrl,
            Price: data.Price,
            Quantity: data.Quantity,
            DateAdded: data.DateAdded,
            CategoryId: data.CategoryId,
            BrandId: data.BrandId,
            IsDeleted: false
        });

        return product;
    }

    async getAll() {
        return await this.Product.findAll({ 
            where: { 
                IsDeleted: false 
            },
            attributes: {
                exclude: ['IsDeleted', 'createdAt', 'updatedAt', 'CategoryId', 'BrandId']
            }, 
            include: [
                {
                    model: this.client.models.Category,
                    as: 'category',
                    attributes: ['Name'],
                    where: { IsDeleted: false }
                },
                {
                    model: this.client.models.Brand,
                    as: 'brand',
                    attributes: ['Name'],
                    where: { IsDeleted: false }
                }
            ]
        });
    }

    async getAllAdmin() {
        const products = await this.Product.findAll({

        include: [
            {
                model: this.client.models.Category,
                as: 'category'
            },
            {
                model: this.client.models.Brand,
                as: 'brand'
            }
        ]
        });

        return products.map(product => {
            if (product.category?.IsDeleted) {
                product.category.Name += '(Deleted)';
            }
            if (product.brand?.IsDeleted) {
                product.brand.Name += '(Deleted)';
            }
            return product;
        });
    }

    async getOne(id) {
        if (!id) throw new Error("Product ID is required");
        return await this.Product.findOne({ 
            where: { 
            id: id,
            IsDeleted: false 
        },
        attributes: {
                exclude: ['IsDeleted', 'createdAt', 'updatedAt', 'CategoryId', 'BrandId']
            },
             include: [
                {
                    model: this.client.models.Category,
                    as: 'category',
                    attributes: ['Name'],
                    where: { IsDeleted: false }
                },
                {
                    model: this.client.models.Brand,
                    as: 'brand',
                    attributes: ['Name'],
                    where: { IsDeleted: false }
                }
            ]
    });
    }

    async getOneAdmin(id) {
        if (!id) throw new Error("Product ID is required");
        const product = await this.Product.findOne({
            where: { 
                id: id
            },
            include: [
                {
                    model: this.client.models.Category,
                    as: 'category'
                },
                {
                    model: this.client.models.Brand,
                    as: 'brand'
                }
            ]
        });

        if (!product.category?.IsDeleted) {
            product.category.Name += '(Deleted)';
        }
        if (!product.brand?.IsDeleted) {
            product.brand.Name += '(Deleted)';
        }

        return product;
    }

    async getOneByName(name) {
        return await this.Product.findOne({ 
            where: { 
                Name: name 
            },
            attributes: {
                exclude: ['IsDeleted', 'createdAt', 'updatedAt', 'CategoryId', 'BrandId']
            },
             include: [
                {
                    model: this.client.models.Category,
                    as: 'category',
                    attributes: ['Name']
                },
                {
                    model: this.client.models.Brand,
                    as: 'brand',
                    attributes: ['Name']
                }
            ]
        });
    }

    getDeleted() {
        return this.Product.findAll({
            where: {
                IsDeleted: true
            }
        });
    }

    async update(id, data) {
        const product = await this.Product.findOne({ 
            where: { 
                id: id 
            } 
        });

        if (!product) return null;

        return product.update({
            Name: data.Name,
            Description: data.Description,
            Price: data.Price,
            Quantity: data.Quantity,
            CategoryId: data.CategoryId,
            BrandId: data.BrandId
        });
    }

    async softDelete(id) {
        const product = await this.Product.findOne({ 
            where: { 
                id: id 
            } 
        });

        if (!product) return null;

        return product.update({
            IsDeleted: true
        });
    }

    async restore(id) {
        const product = await this.Product.findOne({ 
            where: { 
                id: id 
            } 
        });

        if (!product) return null;

        return product.update({
            IsDeleted: false
        });
    }
}

module.exports = ProductService;