const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Sweet = require('../models/Sweet');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

describe('Sweets API', () => {
  let userToken;
  let adminToken;
  let adminUser;
  let regularUser;

  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sweet-shop-test';
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});

    // Create regular user
    regularUser = await User.create({
      username: 'user',
      email: 'user@example.com',
      password: 'password123'
    });
    userToken = jwt.sign(
      { userId: regularUser._id },
      process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );

    // Create admin user
    adminUser = await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin'
    });
    adminToken = jwt.sign(
      { userId: adminUser._id },
      process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );
  });

  describe('POST /api/sweets', () => {
    it('should create a new sweet as admin', async () => {
      const res = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 2.50,
          quantity: 100
        });

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('name', 'Chocolate Bar');
      expect(res.body).toHaveProperty('category', 'Chocolate');
      expect(res.body).toHaveProperty('price', 2.50);
      expect(res.body).toHaveProperty('quantity', 100);
    });

    it('should not create sweet without authentication', async () => {
      const res = await request(app)
        .post('/api/sweets')
        .send({
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 2.50
        });

      expect(res.statusCode).toBe(401);
    });

    it('should not create sweet as regular user', async () => {
      const res = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 2.50
        });

      expect(res.statusCode).toBe(403);
    });
  });

  describe('GET /api/sweets', () => {
    beforeEach(async () => {
      await Sweet.create([
        { name: 'Sweet 1', category: 'Candy', price: 1.00, quantity: 50 },
        { name: 'Sweet 2', category: 'Chocolate', price: 2.00, quantity: 30 }
      ]);
    });

    it('should get all sweets when authenticated', async () => {
      const res = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveLength(2);
    });

    it('should not get sweets without authentication', async () => {
      const res = await request(app)
        .get('/api/sweets');

      expect(res.statusCode).toBe(401);
    });
  });

  describe('GET /api/sweets/search', () => {
    beforeEach(async () => {
      await Sweet.create([
        { name: 'Chocolate Bar', category: 'Chocolate', price: 2.50, quantity: 100 },
        { name: 'Gummy Bears', category: 'Candy', price: 1.50, quantity: 80 },
        { name: 'Lollipop', category: 'Candy', price: 0.50, quantity: 200 }
      ]);
    });

    it('should search sweets by name', async () => {
      const res = await request(app)
        .get('/api/sweets/search?name=chocolate')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveLength(1);
      expect(res.body[0].name).toBe('Chocolate Bar');
    });

    it('should search sweets by category', async () => {
      const res = await request(app)
        .get('/api/sweets/search?category=candy')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(2);
    });

    it('should search sweets by price range', async () => {
      const res = await request(app)
        .get('/api/sweets/search?minPrice=1&maxPrice=2')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('POST /api/sweets/:id/purchase', () => {
    let sweet;

    beforeEach(async () => {
      sweet = await Sweet.create({
        name: 'Test Sweet',
        category: 'Test',
        price: 1.00,
        quantity: 10
      });
    });

    it('should decrease quantity by 1 when purchasing', async () => {
      const res = await request(app)
        .post(`/api/sweets/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.quantity).toBe(9);
    });

    it('should not purchase when quantity is 0', async () => {
      sweet.quantity = 0;
      await sweet.save();

      const res = await request(app)
        .post(`/api/sweets/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe('Sweet is out of stock');
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
    let sweet;

    beforeEach(async () => {
      sweet = await Sweet.create({
        name: 'Test Sweet',
        category: 'Test',
        price: 1.00,
        quantity: 10
      });
    });

    it('should increase quantity when restocking as admin', async () => {
      const res = await request(app)
        .post(`/api/sweets/${sweet._id}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 20 });

      expect(res.statusCode).toBe(200);
      expect(res.body.quantity).toBe(30);
    });

    it('should not restock as regular user', async () => {
      const res = await request(app)
        .post(`/api/sweets/${sweet._id}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ quantity: 20 });

      expect(res.statusCode).toBe(403);
    });
  });
});

