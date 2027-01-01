import { useEffect, useState } from 'react';

const API = '/api/tasks';

async function request(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.status === 204 ? null : res.json();
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const load = async () => setTasks(await request(API));

  // action එකක් run කරලා list එක refresh කරනවා
  const run = async (action) => {
    try {
      setError('');
      await action();
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, []);

  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    run(async () => {
      await request(API, 'POST', { title });
      setTitle('');
    });
  };

  const editTask = (task) => {
    const next = window.prompt('Edit task', task.title);
    if (next?.trim()) run(() => request(`${API}/${task._id}`, 'PUT', { title: next }));
  };

  return (
    <main>
      <h1>Task Manager</h1>

      <form onSubmit={addTask}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task" />
        <button>Add</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() =>
                run(() => request(`${API}/${task._id}`, 'PUT', { completed: !task.completed }))
              }
            />
            <span className={task.completed ? 'done' : ''}>{task.title}</span>
            <button onClick={() => editTask(task)}>Edit</button>
            <button onClick={() => run(() => request(`${API}/${task._id}`, 'DELETE'))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}