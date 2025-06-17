class CartItemService {
    constructor(db, productService) {
        this.client = db.sequelize;
        this.CartItem = db.CartItem;
        this.ProductService = productService;
    }

    async add({CartId, ProductId, Quantity}) {
        const product = await this.ProductService.getOne(ProductId);
        if (!product) {
            throw new Error('Product not found');
        }

        return await this.CartItem.create({
            CartId: CartId,
            ProductId: ProductId,
            Quantity: Quantity
        });
    }

    async getOne(cartId, productId) {
        return await this.CartItem.findOne({
            where: {
                CartId: cartId,
                ProductId: productId
            }
        });
    }

    async updateQuantity(cartItemId, quantity) {
        const cartItem = await this.CartItem.findOne({ 
            where: { 
                id: cartItemId 
            } 
        });

        if (!cartItem) return null;

        return await cartItem.update({ Quantity: quantity });
    }
}

module.exports = CartItemService;