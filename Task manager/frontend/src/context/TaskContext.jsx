import { createContext, useContext, useState, useCallback } from 'react';
import { tasksAPI } from '../services/api';
import toast from 'react-hot-toast';

const TaskContext = createContext(null);

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTask must be used within TaskProvider');
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: '',
    sort: 'newest'
  });

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const queryParams = { ...filters, ...params };
      // Remove empty params
      Object.keys(queryParams).forEach(key => {
        if (!queryParams[key]) delete queryParams[key];
      });
      const res = await tasksAPI.getAll(queryParams);
      setTasks(res.data.data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await tasksAPI.getStats();
      setStats(res.data.data);
    } catch (error) {
      console.error('Failed to fetch stats');
    }
  }, []);

  const createTask = async (taskData) => {
    try {
      const res = await tasksAPI.create(taskData);
      setTasks(prev => [res.data.data, ...prev]);
      toast.success('Task created successfully! ✨');
      fetchStats();
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || error.response?.data?.errors?.[0] || 'Failed to create task';
      toast.error(message);
      return { success: false };
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const res = await tasksAPI.update(id, taskData);
      setTasks(prev => prev.map(t => t._id === id ? res.data.data : t));
      toast.success('Task updated successfully! ✅');
      fetchStats();
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update task';
      toast.error(message);
      return { success: false };
    }
  };

  const deleteTask = async (id) => {
    try {
      await tasksAPI.delete(id);
      setTasks(prev => prev.filter(t => t._id !== id));
      toast.success('Task deleted! 🗑️');
      fetchStats();
      return { success: true };
    } catch (error) {
      toast.error('Failed to delete task');
      return { success: false };
    }
  };

  const deleteCompletedTasks = async () => {
    try {
      const res = await tasksAPI.deleteCompleted();
      setTasks(prev => prev.filter(t => !t.completed));
      toast.success(`${res.data.deletedCount} completed task(s) removed! 🧹`);
      fetchStats();
    } catch (error) {
      toast.error('Failed to delete completed tasks');
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await tasksAPI.toggle(id);
      setTasks(prev => prev.map(t => t._id === id ? res.data.data : t));
      const task = res.data.data;
      toast.success(task.completed ? 'Task completed! 🎉' : 'Task marked as pending');
      fetchStats();
    } catch (error) {
      toast.error('Failed to toggle task');
    }
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  return (
    <TaskContext.Provider value={{
      tasks, stats, loading, filters,
      fetchTasks, fetchStats, createTask, updateTask,
      deleteTask, deleteCompletedTasks, toggleTask, updateFilters
    }}>
      {children}
    </TaskContext.Provider>
  );
};
