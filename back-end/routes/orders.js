var express = require('express');
var router = express.Router();
var db = require("../models");
var OrderService = require("../services/OrderService");
var orderService = new OrderService(db);
var { isAuth, isAdmin } = require("../middleware/middleware");




router.get('/', isAuth, async (req, res, next) => {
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

router.put('/update/:orderId', isAuth, isAdmin, async (req, res, next) => {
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