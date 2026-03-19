import { useState, useEffect, useCallback } from 'react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const fetchProjects = useCallback(async (pageNum = page) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/projects?page=${pageNum}&limit=${limit}`);
      if (!res.ok) throw new Error('Failed to fetch projects');
      const data = await res.json();

      if (Array.isArray(data)) {
        // Plain array response
        setProjects(normalizeIds(data));
        setTotalPages(1);
      } else {
        // Paginated: { meta: { total, page, limit, pages }, data: [...] }
        const items = data.data || data.projects || [];
        setProjects(normalizeIds(items));
        setTotalPages(data.meta?.pages || data.totalPages || Math.ceil((data.meta?.total || 0) / limit) || 1);
      }
    } catch (err) {
      setError(err.message);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchProjects(page);
  }, [page, fetchProjects]);

  const createProject = async (data) => {
    const res = await fetch(`${BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || 'Failed to create project');
    }
    await fetchProjects(page);
  };

  const deleteProject = async (id) => {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete project');
    await fetchProjects(page);
  };

  return {
    projects,
    loading,
    error,
    page,
    totalPages,
    setPage,
    fetchProjects,
    createProject,
    deleteProject,
  };
}

// Normalize MongoDB _id to id for consistent frontend usage
function normalizeIds(items) {
  return items.map((item) => ({
    ...item,
    id: item._id || item.id,
  }));
}
