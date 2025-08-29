const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');
const Task = require('../src/models/Task');
const { connect, close } = require('./setup-db');

let token;

beforeAll(async () => {
  await connect();
  const passwordHash = await User.hashPassword('password');
  const user = await User.create({ name: 'Bob', email: 'bob@example.com', passwordHash });
  await Task.create({ title: 'Overdue', dueDate: new Date(Date.now() - 86400000), createdBy: user._id, assignee: user._id });
  await Task.create({ title: 'Done task', status: 'done', createdBy: user._id, assignee: user._id });
  const res = await request(app)
    .post('/auth/login')
    .send({ email: 'bob@example.com', password: 'password' });
  token = res.body.token;
});

afterAll(async () => {
  await close();
});

describe('Stats', () => {
  it('returns overview', async () => {
    const res = await request(app)
      .get('/stats/overview')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(res.body).toHaveProperty('byStatus');
    expect(res.body).toHaveProperty('overdue');
    expect(typeof res.body.overdue).toBe('number');
  });
});


