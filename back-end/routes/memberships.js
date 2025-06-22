var express = require('express');
var router = express.Router();
var Sequelize = require("sequelize");
var db = require("../models");
var { isAuth, isAdmin  } = require("../middleware/middleware");
var MembershipService = require("../services/MembershipService");
var membershipService = new MembershipService(db, Sequelize);


router.get('/', isAuth, isAdmin, async (req, res) => {

/*  #swagger.tags = ['Membership']
    #swagger.description = 'Returns a list of all membership tiers (e.g., Bronze, Silver, Gold)'
    #swagger.security = [{ "Bearer": [] }]
    #swagger.responses[200] = {
      description: 'Membership list retrieved successfully',
      schema: {
        status: 'success',
        data: [
          {
            id: 1,
            Name: 'Bronze',
            Discount: 0
          },
          {
            id: 2,
            Name: 'Silver',
            Discount: 15
          },
          {
            id: 3,
            Name: 'Gold',
            Discount: 30
          }
        ]
      }
    }
    #swagger.responses[400] = {
      description: 'Error while retrieving memberships',
      schema: {
        status: 'error',
        message: 'Error message here'
      }
    }
*/

  try {
    const memberships = await membershipService.getAll();
    res.json({ status: 'success', data: memberships });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});


module.exports = router;