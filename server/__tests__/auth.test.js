const request = require('supertest');
const app = require('../src/app');
const { connect, close } = require('./setup-db');

beforeAll(async () => {
  await connect();
});

afterAll(async () => {
  await close();
});

describe('Auth', () => {
  it('registers and logs in a user', async () => {
    const reg = await request(app)
      .post('/auth/register')
      .send({ name: 'Test', email: 'test@example.com', password: 'password' })
      .expect(201);
    expect(reg.body.user.email).toBe('test@example.com');
    expect(reg.body.token).toBeTruthy();

    const login = await request(app)
      .post('/auth/login')
      .send({ email: 'test@example.com', password: 'password' })
      .expect(200);
    expect(login.body.user.email).toBe('test@example.com');
    expect(login.body.token).toBeTruthy();
  });
});


