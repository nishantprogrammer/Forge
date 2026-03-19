import { useState, useEffect, useCallback } from 'react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function useTasks(projectId) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('asc');

  const fetchTasks = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    setError(null);
    try {
      let url = `${BASE_URL}/projects/${projectId}/tasks?sort=due_date&order=${sortOrder}`;
      if (filter !== 'All') {
        url += `&status=${filter}`;
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch tasks');
      const data = await res.json();

      // Handle both array and { meta, data } responses
      let items;
      if (Array.isArray(data)) {
        items = data;
      } else {
        items = data.data || data.tasks || [];
      }
      // Normalize _id → id
      setTasks(items.map((t) => ({ ...t, id: t._id || t.id })));
    } catch (err) {
      setError(err.message);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [projectId, filter, sortOrder]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (data) => {
    const res = await fetch(`${BASE_URL}/projects/${projectId}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || 'Failed to create task');
    }
    await fetchTasks();
  };

  const updateTask = async (taskId, data) => {
    const res = await fetch(`${BASE_URL}/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update task');
    await fetchTasks();
  };

  const deleteTask = async (taskId) => {
    const res = await fetch(`${BASE_URL}/tasks/${taskId}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete task');
    await fetchTasks();
  };

  return {
    tasks,
    loading,
    error,
    filter,
    setFilter,
    sortOrder,
    setSortOrder,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  };
}
