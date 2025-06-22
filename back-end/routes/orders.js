var express = require('express');
var router = express.Router();
var db = require("../models");
var OrderService = require("../services/OrderService");
var orderService = new OrderService(db);
var { isAuth, isAdmin } = require("../middleware/middleware");




router.get('/', isAuth, async (req, res, next) => {

/*  #swagger.tags = ['Orders']
    #swagger.description = 'Get all orders. Admins get all orders. Users get only their own orders.'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.responses[200] = {
      description: 'Orders retrieved successfully',
      schema: {
        status: 'success',
        data: [
          {
            id: 1,
            UserId: 2,
            StatusId: 1,
            createdAt: "2024-06-01T12:00:00Z",
            updatedAt: "2024-06-02T12:00:00Z",
            orderItems: [
              {
                id: 10,
                ProductId: 5,
                Quantity: 2,
                product: {
                  id: 5,
                  Name: "Laptop",
                  Price: 1200.00
                }
              }
            ],
            status: {
              id: 1,
              Name: "In Progress"
            }
          }
        ]
      }
    }
    #swagger.responses[500] = {
      description: 'Internal server error',
      schema: { status: 'error', message: 'Something went wrong' }
    }
*/

  const user = req.user;

  try {
    if (user.role === 'Admin') {
      const orders = await orderService.getAllOrdersAdmin();
      return res.status(200).json({ status: 'success', data: orders });
    } else {
      const orders = await orderService.getOrdersUser(user.id);
      return res.status(200).json({ status: 'success', data: orders });
    } 
  } catch (err) {
    return res.status(500).json({ status: 'error', message: err.message });
  }
});

router.get('/:orderId', isAuth, async (req, res, next) => {

/*  #swagger.tags = ['Orders']
    #swagger.description = 'Get a specific order by ID. Admins can view all orders. Users can only view their own.'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['orderId'] = {
      in: 'path',
      required: true,
      type: 'integer',
      description: 'ID of the order'
    }
    #swagger.responses[200] = {
      description: 'Order retrieved successfully',
      schema: {
        status: 'success',
        data: {
          id: 1,
          UserId: 2,
          StatusId: 1,
          createdAt: "2024-06-01T12:00:00Z",
          orderItems: [],
          status: { id: 1, Name: "In Progress" }
        }
      }
    }
    #swagger.responses[403] = {
      description: 'Forbidden - Trying to access another user’s order',
      schema: { status: 'fail', message: 'Naughty boy, this is not yours' }
    }
    #swagger.responses[404] = {
      description: 'Order not found',
      schema: { status: 'fail', message: 'Order not found' }
    }
*/

    const { orderId } = req.params;
    const user = req.user;

    try {

        const order = await orderService.getOne(orderId);
        if (!order) {
        return res.status(404).json({ status: 'fail', message: 'Order not found' });
        }

        if (user.role !== 'Admin' && order.UserId !== user.id) {
         return res.status(403).json({ status: 'fail', message: 'Naughty boy, this is not yours' });
        }

        return res.status(200).json({ status: 'success', data: order });

    } catch (err) {
        return res.status(500).json({ status: 'error', message: err.message });
    }
});

router.put('/:orderId', isAuth, isAdmin, async (req, res, next) => {

/*  #swagger.tags = ['Orders']
    #swagger.description = 'Update the status of an order (Admin only)'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.parameters['orderId'] = {
      in: 'path',
      required: true,
      type: 'integer',
      description: 'ID of the order'
    }
    #swagger.parameters['statusId'] = {
      in: 'body',
      required: true,
      schema: { statusId: 2 },
      description: 'New status ID to set'
    }
    #swagger.responses[200] = {
      description: 'Order status updated successfully',
      schema: {
        status: 'success',
        data: {
          id: 1,
          StatusId: 2,
          updatedAt: "2024-06-02T12:00:00Z"
        }
      }
    }
    #swagger.responses[400] = {
      description: 'Missing order ID or status ID',
      schema: { status: 'fail', message: 'Both Order ID and Status ID required' }
    }
    #swagger.responses[404] = {
      description: 'Order not found',
      schema: { message: 'Order not found' }
    }
    #swagger.responses[500] = {
      description: 'Failed to update order',
      schema: { status: 'error', message: 'Failed to update order' }
    }
*/

    const { orderId } = req.params;
    const { statusId } = req.body;

    if(!orderId || !statusId) {
        return res.status(400).json({ status: 'fail', message: 'Both Order ID and Status ID required' });
    }

    try {
        const updatedOrder = await orderService.updateStatus(orderId, statusId);
        if(!updatedOrder) {
            return res.status(404).json({ message: 'Order not found'});
        }
        res.json({ status: 'success', data: updatedOrder});
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Failed to update order'});
    }
});


module.exports = router;