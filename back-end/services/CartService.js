class CartService {
    constructor(db, cartItemService, productService) {
        this.client = db.sequelize;
        this.Cart = db.Cart;
        this.Product = db.Product;
        this.User = db.User;
        this.Membership = db.Membership;
        this.CartItem = db.CartItem;

        this.CartItemService = cartItemService;
        this.ProductService = productService;
    }

    async createCart(userId, transaction) {
        return await this.Cart.create({ UserId: userId }, { transaction });
    }

    async getOne(userId) {
        let cart = await this.Cart.findOne({ where: { UserId: userId } });
        if (!cart) {
            cart = await this.createCart(userId);
        }
        return cart;
    }

    async addItem(userId, productId, quantity) {
        if (!userId || !productId || !quantity) {
    throw new Error(`Invalid input. userId: ${userId}, productId: ${productId}, quantity: ${quantity}`);
  }

        const cart = await this.getOne(userId);

        const existingCartItem = await this.CartItemService.getOne(cart.id, productId);
        const product = await this.ProductService.getOne(productId);

        if (!product) {
            throw new Error('Product not found or unavailable.');
        }

        const totalQty = existingCartItem ? existingCartItem.Quantity + quantity : quantity;
        if (totalQty > product.Quantity) {
            throw new Error('Insufficient product quantity.');
        }

        if (existingCartItem) {
            return await this.CartItemService.updateQuantity(existingCartItem.id, totalQty);
        }

        return await this.CartItemService.add({
            CartId: cart.id,
            ProductId: productId,
            Quantity: quantity
        });
    }

    async calculateTotalWithDiscount(userId) {
        const cart = await this.Cart.findOne({
            where: { UserId: userId },
            include: [{
                model: this.CartItem,
                as: 'cartItems',
                include: [{
                    model: this.Product,
                    as: 'product'
                }]
            }]
        });

        if (!cart || !cart.cartItems) return { subtotal: 0, discount: 0, discountAmount: 0, total: 0 };

        let subtotal = 0;
        for (const item of cart.cartItems) {
            subtotal += item.Quantity * item.product.Price;
        }

        const user = await this.User.findByPk(userId, {
            include: [{ model: this.Membership, as: 'membership' }]
        });

        const discount = user?.membership?.Discount || 0;
        const discountAmount = (discount / 100) * subtotal;
        const total = subtotal - discountAmount;

        return { subtotal, discount, discountAmount, total };
    }
}

module.exports = CartService;