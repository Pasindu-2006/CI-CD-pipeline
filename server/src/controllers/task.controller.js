import * as service from '../services/task.service.js';

const notFound = (res) => res.status(404).json({ message: 'Task not found' });

export async function getTasks(req, res) {
  res.json(await service.getAll());
}

export async function getTask(req, res) {
  const task = await service.getById(req.params.id);
  if (!task) return notFound(res);
  res.json(task);
}

export async function createTask(req, res) {
  res.status(201).json(await service.create(req.body));
}

export async function updateTask(req, res) {
  const task = await service.update(req.params.id, req.body);
  if (!task) return notFound(res);
  res.json(task);
}

export async function deleteTask(req, res) {
  const task = await service.remove(req.params.id);
  if (!task) return notFound(res);
  res.status(204).end();
}