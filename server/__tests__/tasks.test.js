const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');
const { connect, close } = require('./setup-db');

let token;

beforeAll(async () => {
  await connect();
  const passwordHash = await User.hashPassword('password');
  await User.create({ name: 'Alice', email: 'alice@example.com', passwordHash });
  const res = await request(app)
    .post('/auth/login')
    .send({ email: 'alice@example.com', password: 'password' });
  token = res.body.token;
});

afterAll(async () => {
  await close();
});

describe('Tasks', () => {
  it('creates and lists tasks', async () => {
    const created = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'First Task', priority: 'high', status: 'todo' })
      .expect(201);
    expect(created.body.task.title).toBe('First Task');

    const list = await request(app)
      .get('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(list.body.items.length).toBeGreaterThanOrEqual(1);
  });
});


