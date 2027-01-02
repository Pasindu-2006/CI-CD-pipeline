import request from 'supertest';
import { describe, test, expect, vi, beforeEach } from 'vitest';
import app from '../src/app.js';
import * as service from '../src/services/task.service.js';

vi.mock('../src/services/task.service.js');

beforeEach(() => vi.resetAllMocks());

describe('Task API', () => {
  test('lists tasks', async () => {
    service.getAll.mockResolvedValue([{ title: 'A' }]);
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  test('creates a task', async () => {
    service.create.mockResolvedValue({ title: 'B' });
    const res = await request(app).post('/api/tasks').send({ title: 'B' });
    expect(res.status).toBe(201);
  });

  test('returns 404 for a missing task', async () => {
    service.getById.mockResolvedValue(null);
    const res = await request(app).get('/api/tasks/123');
    expect(res.status).toBe(404);
  });

  test('returns 400 for an invalid id', async () => {
    const error = Object.assign(new Error('Invalid id'), { name: 'CastError' });
    service.getById.mockRejectedValue(error);
    const res = await request(app).get('/api/tasks/abc');
    expect(res.status).toBe(400);
  });
});