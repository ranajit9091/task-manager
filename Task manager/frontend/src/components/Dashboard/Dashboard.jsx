import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTask } from '../../context/TaskContext';
import { HiOutlineLogout, HiOutlinePlus, HiOutlineSearch, HiOutlineTrash, HiOutlinePencil, HiOutlineX, HiOutlineCalendar, HiOutlineClipboardList, HiOutlineCheckCircle, HiOutlineClock, HiOutlineExclamationCircle } from 'react-icons/hi';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const {
    tasks, stats, loading, filters,
    fetchTasks, fetchStats, createTask, updateTask,
    deleteTask, deleteCompletedTasks, toggleTask, updateFilters
  } = useTask();

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskForm, setTaskForm] = useState({
    title: '', description: '', priority: 'medium', dueDate: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Fetch tasks and stats on mount and filter change
  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [filters]);

  // Open modal for new task
  const openNewTask = () => {
    setEditingTask(null);
    setTaskForm({ title: '', description: '', priority: 'medium', dueDate: '' });
    setFormErrors({});
    setShowModal(true);
  };

  // Open modal for editing
  const openEditTask = (task) => {
    setEditingTask(task);
    setTaskForm({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
    });
    setFormErrors({});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTask(null);
    setFormErrors({});
  };

  const validateForm = () => {
    const errs = {};
    if (!taskForm.title.trim()) errs.title = 'Title is required';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitTask = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    const data = {
      ...taskForm,
      dueDate: taskForm.dueDate || null
    };

    let result;
    if (editingTask) {
      result = await updateTask(editingTask._id, data);
    } else {
      result = await createTask(data);
    }

    setSubmitting(false);
    if (result.success) {
      closeModal();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(id);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  const isOverdue = (task) => {
    if (!task.dueDate || task.completed) return false;
    return new Date(task.dueDate) < new Date();
  };

  const handleSearchChange = useCallback((e) => {
    updateFilters({ search: e.target.value });
  }, [updateFilters]);

  return (
    <div className="dashboard">
      {/* Navbar */}
      <nav className="navbar" id="main-navbar">
        <div className="navbar-brand">
          <span className="logo-icon">✦</span>
          <span className="gradient-text">TaskFlow</span>
        </div>
        <div className="navbar-right">
          <div className="navbar-user">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span>{user?.name}</span>
          </div>
          <button className="logout-btn" onClick={logout} id="logout-btn">
            <HiOutlineLogout /> Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        {/* Stats */}
        <div className="stats-grid" id="stats-grid">
          <div className="stat-card total">
            <div className="stat-card-header">
              <span className="stat-card-label">Total Tasks</span>
              <div className="stat-card-icon"><HiOutlineClipboardList /></div>
            </div>
            <div className="stat-card-value">{stats?.total ?? 0}</div>
            <div className="stat-card-sub">All tasks in workspace</div>
          </div>
          <div className="stat-card completed">
            <div className="stat-card-header">
              <span className="stat-card-label">Completed</span>
              <div className="stat-card-icon"><HiOutlineCheckCircle /></div>
            </div>
            <div className="stat-card-value">{stats?.completed ?? 0}</div>
            <div className="stat-card-sub">{stats?.completionRate ?? 0}% completion rate</div>
          </div>
          <div className="stat-card pending">
            <div className="stat-card-header">
              <span className="stat-card-label">Pending</span>
              <div className="stat-card-icon"><HiOutlineClock /></div>
            </div>
            <div className="stat-card-value">{stats?.pending ?? 0}</div>
            <div className="stat-card-sub">Tasks remaining</div>
          </div>
          <div className="stat-card overdue">
            <div className="stat-card-header">
              <span className="stat-card-label">Overdue</span>
              <div className="stat-card-icon"><HiOutlineExclamationCircle /></div>
            </div>
            <div className="stat-card-value">{stats?.overdue ?? 0}</div>
            <div className="stat-card-sub">Need attention</div>
          </div>
        </div>

        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">Your Tasks</h2>
          <button className="add-task-btn" onClick={openNewTask} id="add-task-btn">
            <HiOutlinePlus /> New Task
          </button>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar" id="filter-bar">
          <div className="search-wrapper">
            <HiOutlineSearch className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={handleSearchChange}
              id="search-input"
            />
          </div>
          <select
            className="filter-select"
            value={filters.status}
            onChange={(e) => updateFilters({ status: e.target.value })}
            id="filter-status"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <select
            className="filter-select"
            value={filters.priority}
            onChange={(e) => updateFilters({ priority: e.target.value })}
            id="filter-priority"
          >
            <option value="">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            className="filter-select"
            value={filters.sort}
            onChange={(e) => updateFilters({ sort: e.target.value })}
            id="filter-sort"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">By Priority</option>
            <option value="dueDate">By Due Date</option>
          </select>
          <button
            className="clear-completed-btn"
            onClick={deleteCompletedTasks}
            id="clear-completed-btn"
          >
            <HiOutlineTrash /> Clear Done
          </button>
        </div>

        {/* Task List */}
        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state" id="empty-state">
            <div className="empty-state-icon">📋</div>
            <h3>No tasks found</h3>
            <p>
              {filters.search || filters.status || filters.priority
                ? 'Try adjusting your filters'
                : 'Click "New Task" to create your first task'}
            </p>
          </div>
        ) : (
          <div className="task-list" id="task-list">
            {tasks.map((task, index) => (
              <div
                key={task._id}
                className={`task-card priority-${task.priority} ${task.completed ? 'completed' : ''}`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => toggleTask(task._id)}
                  aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}
                >
                  {task.completed ? '✓' : ''}
                </button>
                <div className="task-info">
                  <div className="task-title">{task.title}</div>
                  {task.description && (
                    <div className="task-description">{task.description}</div>
                  )}
                  <div className="task-meta">
                    <span className={`task-badge ${task.priority}`}>
                      {task.priority}
                    </span>
                    {task.dueDate && (
                      <span className={`task-date ${isOverdue(task) ? 'overdue' : ''}`}>
                        <HiOutlineCalendar />
                        {isOverdue(task) ? 'Overdue: ' : ''}
                        {formatDate(task.dueDate)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="task-actions">
                  <button
                    className="task-action-btn edit"
                    onClick={() => openEditTask(task)}
                    aria-label="Edit task"
                  >
                    <HiOutlinePencil />
                  </button>
                  <button
                    className="task-action-btn delete"
                    onClick={() => handleDelete(task._id)}
                    aria-label="Delete task"
                  >
                    <HiOutlineTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Task Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal-content" id="task-modal">
            <div className="modal-header">
              <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
              <button className="modal-close" onClick={closeModal}>
                <HiOutlineX />
              </button>
            </div>
            <form className="modal-form" onSubmit={handleSubmitTask}>
              <div className="form-group">
                <label htmlFor="task-title">Title</label>
                <input
                  type="text"
                  id="task-title"
                  className={`form-input ${formErrors.title ? 'error' : ''}`}
                  placeholder="What needs to be done?"
                  value={taskForm.title}
                  onChange={(e) => {
                    setTaskForm({ ...taskForm, title: e.target.value });
                    if (formErrors.title) setFormErrors({ ...formErrors, title: '' });
                  }}
                  autoFocus
                />
                {formErrors.title && <span className="form-error">{formErrors.title}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  className="form-textarea"
                  placeholder="Add some details (optional)"
                  value={taskForm.description}
                  onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="task-priority">Priority</label>
                  <select
                    id="task-priority"
                    className="form-input"
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="low">🟢 Low</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🔴 High</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="task-duedate">Due Date</label>
                  <input
                    type="date"
                    id="task-duedate"
                    className="form-input"
                    value={taskForm.dueDate}
                    onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="modal-btn secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="modal-btn primary" disabled={submitting}>
                  {submitting ? 'Saving...' : editingTask ? 'Save Changes' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
