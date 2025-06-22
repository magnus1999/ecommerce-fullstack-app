const request = require('supertest');
const URL = 'http://localhost:3000';
const db = require('../models');

describe('Backend-api-test', () => {
    let categoryId;
    let brandId;
    let productId;
    let token;

beforeAll(async () => {
  const res = await request(URL)
    .post('/auth/login')
    .send({
      identifier: 'admin@noroff.no',
      password: 'P@ssword2023'
    });

  expect(res.statusCode).toBe(200);
  token = res.body.data.token;
  expect(token).toBeDefined();
});


 test('POST /categories - create TEST_CATEGORY', async () => {
  const res = await request(URL)
    .post('/categories')
    .set('Authorization', `Bearer ${token}`)
    .send({ Name: 'TEST_CATEGORY' });

  expect(res.statusCode).toBe(201);
  expect(res.body.data.Name).toBe('TEST_CATEGORY');
  categoryId = res.body.data.id;
});

  test('POST /brands - Create brand TEST_BRAND', async () => {
    const res = await request(URL)
      .post('/brands')
      .set('Authorization', `Bearer ${token}`)
      .send({ Name: 'TEST_BRAND' });

    expect(res.statusCode).toBe(201);
    expect(res.body.data.Name).toBe('TEST_BRAND');
    brandId = res.body.data.id;
  });

  test('POST /products - Create product TEST_PRODUCT', async () => {
    const res = await request(URL)
      .post('/products/add')
      .set('Authorization', `Bearer ${token}`)
      .send({
        Name: 'TEST_PRODUCT',
        Description: 'For testing',
        ImgUrl: 'http://example.com/image.jpg',
        Price: 99.99,
        Quantity: 10,
        BrandId: brandId,
        CategoryId: categoryId
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.Name).toBe('TEST_PRODUCT');
    productId = res.body.data.id;
  });

  test('Get product TEST_PRODUCT with brand and category', async () => {
    const res = await request(URL)
      .get(`/products/${productId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.product.Name).toBe('TEST_PRODUCT');
    expect(res.body.data.product.brand.Name).toBe('TEST_BRAND');
    expect(res.body.data.product.category.Name).toBe('TEST_CATEGORY');
  });

  test('Update category to TEST_CATEGORY2', async () => {
    const res = await request(URL)
      .put(`/categories/${categoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ Name: 'TEST_CATEGORY2' });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.Name).toBe('TEST_CATEGORY2');
  });

  test('Update brand to TEST_BRAND2', async () => {
    const res = await request(URL)
      .put(`/brands/${brandId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ Name: 'TEST_BRAND2' });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.Name).toBe('TEST_BRAND2');
  });

  test('Get product again with updated brand/category', async () => {
    const res = await request(URL)
      .get(`/products/${productId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.product.Name).toBe('TEST_PRODUCT');
    expect(res.body.data.product.brand.Name).toBe('TEST_BRAND2');
    expect(res.body.data.product.category.Name).toBe('TEST_CATEGORY2');
  });

  test('Delete TEST_PRODUCT', async () => {
    const res = await request(URL)
      .delete(`/products/${productId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });

    afterAll(async () => {
    await db.Product.destroy({ where: { id: productId }, force: true });
    await db.Brand.destroy({ where: { id: brandId }, force: true });
    await db.Category.destroy({ where: { id: categoryId }, force: true });
    await db.sequelize.close();
  });
});