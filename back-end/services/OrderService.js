class OrderService {
    constructor(db) {
        this.client = db.sequelize;
        this.Order = db.Order;
        this.Status = db.Status;
        this.db = db;
    }

    async getOne(id) {
        return await this.Order.findOne({ 
          where: { id }, 
          attributes: [
            'id',
            'FirstName',
            'LastName',
            'Email',
            'Address',
            'TotalPrice',
            'OrderNumber',
          ],
        include: [
            { model: this.db.OrderItem,
                as: 'orderItems',
                
            },
            { model: this.db.Status,
                as: 'status'
            }
        ]
        });
    }


   async getOrdersUser(userId) {
    return await this.Order.findAll({
     where: { UserId: userId },
       attributes: [
        'id',
        'FirstName',
        'LastName',
        'Email',
        'Address',
        'TotalPrice',
        'OrderNumber',
     ],
     include: [
        { model: this.db.OrderItem, 
          as: 'orderItems',
         },
        { model: this.db.Status, 
          as: 'status' 
       }
      ],
      order: [['createdAt', 'DESC']]
      });
    }

    async getAllOrdersAdmin() {
      return await this.Order.findAll({
        attributes: [
          'id',
          'FirstName',
          'LastName',
          'Email',
          'Address',
          'TotalPrice',
          'OrderNumber',
          'CreatedAt',
          'UpdatedAt'
        ],
        include: [
          { model: this.db.OrderItem, 
            as: 'orderItems'
        },
          { model: this.db.Status, 
            as: 'status' }
        ],
        order: [['createdAt', 'DESC']]
      });
    }

    async updateStatus(orderId, statusId) {
        const order = await this.Order.findOne({ where: { 
            id: orderId 
        } 
    });
        if (!order) return null;

    const status = await this.Status.findOne({ where: { 
        id: statusId 
    } 
    });
    if (!status) {
        throw new Error('Invalid status');
    }

        return await order.update({ StatusId: statusId });
    }

    async calculateDiscount(subtotal, discount) {
        const discountAmount = (discount / 100) * subtotal;
        const total = subtotal - discountAmount;
        return { discountAmount, total };
    }


   async checkoutCart(userId) {
    const UserService = require('./UserService');
    const userService = new UserService(this.db);


    const cart = await this.db.Cart.findOne({
      where: { UserId: userId },
      include: {
        model: this.db.CartItem,
        as: 'cartItems',
        include: {
          model: this.db.Product,
          as: 'product',
          include: {
            model: this.db.Brand,
            as: 'brand'
          }
        }
      }
    });

    if (!cart || cart.cartItems.length === 0) {
      throw new Error('Cart is empty.');
    }

    for (const item of cart.cartItems) {
      if (item.Quantity > item.product.Quantity) {
        throw new Error(`Product "${item.product.Name}" does not have enough stock.`);
      }
    }

    const user = await userService.getOneById(userId, {
      include: { model: this.db.Membership, as: 'membership' }
    });

    let subtotal = 0;
    for (const item of cart.cartItems) {
      subtotal += item.product.Price * item.Quantity;
    }

    const discount = user.membership?.Discount || 0;
    const { total } = await this.calculateDiscount(subtotal, discount);

const transaction = await this.db.sequelize.transaction();

try {
  const order = await this.db.Order.create({
    UserId: userId,
    FirstName: user.FirstName,
    LastName: user.LastName,
    Email: user.Email,
    Address: user.Address,
    TotalPrice: total,
    OrderNumber: Math.random().toString(36).substring(2, 10),
    StatusId: 1
  }, { transaction });

  for (const item of cart.cartItems) {
    await this.db.OrderItem.create({
      OrderId: order.id,
      ProductId: item.ProductId,
      Name: item.product.Name,
      Brand: item.product.brand.Name,
      Quantity: item.Quantity,
      Price: item.product.Price
    }, { transaction });

    item.product.Quantity -= item.Quantity;
    await item.product.save({ transaction });
  }

  await this.db.CartItem.destroy({ where: { CartId: cart.id }, transaction });

  await transaction.commit();

  await userService.updateMembershipStatus(userId);

  return {
    orderId: order.id,
    total,
    discount,
    orderNumber: order.OrderNumber
  };
} catch (err) {
  await transaction.rollback();
  throw new Error('Checkout failed: ' + err.message);
}
}
}


module.exports = OrderService;