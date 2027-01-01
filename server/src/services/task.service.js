import Task from '../models/task.model.js';

function pick({ title, completed } = {}) {
  const data = {};
  if (title !== undefined) data.title = title;
  if (completed !== undefined) data.completed = completed;
  return data;
}

export const getAll = () => Task.find().sort({ createdAt: -1 });
export const getById = (id) => Task.findById(id);
export const create = (body) => Task.create(pick(body));
export const update = (id, body) =>
  Task.findByIdAndUpdate(id, pick(body), {
    returnDocument: 'after', 
    runValidators: true,     
  });
export const remove = (id) => Task.findByIdAndDelete(id);