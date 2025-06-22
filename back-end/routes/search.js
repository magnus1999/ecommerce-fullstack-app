const express = require('express');
const router = express.Router();
const db = require('../models');
const sequelize = db.sequelize;

router.post('/', async (req, res) => {

/*  #swagger.tags = ['Search']
    #swagger.description = 'Search products by name, brand, or category.'
    #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: {
            term: 'shirt'
        }
    }
    #swagger.responses[200] = {
        description: 'Search results returned successfully',
        schema: {
            result: [
                {
                    id: 1,
                    Name: "T-Shirt",
                    Price: 29.99,
                    Quantity: 10,
                    BrandId: 2,
                    CategoryId: 3,
                    brandName: "Nike",
                    categoryName: "Apparel"
                }
            ],
            count: 1
        }
    }
    #swagger.responses[500] = {
        description: 'Search failed',
        schema: {
            error: "Search failed."
        }
    }
*/

  const { term } = req.body;

  try {
    const query = `
      SELECT p.*, b.Name AS brandName, c.Name AS categoryName
      FROM Products p
      LEFT JOIN Brands b ON p.BrandId = b.id
      LEFT JOIN Categories c ON p.CategoryId = c.id
      WHERE LOWER(p.Name) LIKE :term
         OR LOWER(b.Name) LIKE :term
         OR LOWER(c.Name) LIKE :term
    `;

    const replacements = { term: `%${term.toLowerCase()}%` };

const results = await sequelize.query(query, {
  replacements,
  type: sequelize.QueryTypes.SELECT,
});

res.json({
  result: results,
  count: results.length
});

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Search failed.' });
  }
});

module.exports = router;