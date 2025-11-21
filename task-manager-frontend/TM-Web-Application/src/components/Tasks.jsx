import React, { useEffect, useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Tasks() {
	const [tasks, setTasks] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [userName, setUserName] = useState('');

	const [newTask, setNewTask] = useState({ title: '', description: '' });
	const [editingId, setEditingId] = useState(null);
	const [editingTask, setEditingTask] = useState({ title: '', description: '' });

	const navigate = useNavigate();

	useEffect(() => {
		const name = localStorage.getItem('userName');
		if (name) setUserName(name);
		loadTasks();
	}, []);

	const loadTasks = async () => {
		setLoading(true);
		setError(null);
		try {
			const res = await API.get('/tasks');
			setTasks(Array.isArray(res.data) ? res.data : []);
		} catch (err) {
			if (err.response?.status === 401) {
				localStorage.removeItem('token');
				localStorage.removeItem('userName');
				navigate('/login');
				return;
			}
			setError('Failed to load tasks');
		} finally {
			setLoading(false);
		}
	};

	const handleAdd = async (e) => {
		e.preventDefault();
		setError(null);

		if (!newTask.title.trim()) {
			setError('Title is required');
			return;
		}

		try {
			const res = await API.post('/tasks', {
				title: newTask.title.trim(),
				description: newTask.description.trim()
			});
			setTasks([res.data, ...tasks]);
			setNewTask({ title: '', description: '' });
		} catch (err) {
			if (err.response?.status === 401) {
				localStorage.removeItem('token');
				navigate('/login');
				return;
			}
			setError(err.response?.data?.msg || 'Failed to add task');
		}
	};

	const startEdit = (task) => {
		setEditingId(task._id);
		setEditingTask({ title: task.title, description: task.description });
		setError(null);
	};

	const cancelEdit = () => {
		setEditingId(null);
		setEditingTask({ title: '', description: '' });
		setError(null);
	};

	const saveEdit = async (id) => {
		if (!editingTask.title.trim()) {
			setError('Title is required');
			return;
		}

		try {
			const res = await API.put(`/tasks/${id}`, {
				title: editingTask.title.trim(),
				description: editingTask.description.trim()
			});
			setTasks(tasks.map(t => t._id === id ? res.data : t));
			cancelEdit();
		} catch (err) {
			if (err.response?.status === 401) {
				localStorage.removeItem('token');
				navigate('/login');
				return;
			}
			setError(err.response?.data?.msg || 'Failed to update task');
		}
	};

	const handleDelete = async (id) => {
		if (!window.confirm('Are you sure you want to delete this task?')) return;

		try {
			await API.delete(`/tasks/${id}`);
			setTasks(tasks.filter(t => t._id !== id));
		} catch (err) {
			if (err.response?.status === 401) {
				localStorage.removeItem('token');
				navigate('/login');
				return;
			}
			setError(err.response?.data?.msg || 'Failed to delete task');
		}
	};

	const toggleStatus = async (task) => {
		try {
			const res = await API.put(`/tasks/${task._id}`, {
				status: task.status === 'Completed' ? 'Pending' : 'Completed'
			});
			setTasks(tasks.map(t => t._id === task._id ? res.data : t));
		} catch (err) {
			if (err.response?.status === 401) {
				localStorage.removeItem('token');
				navigate('/login');
				return;
			}
			setError(err.response?.data?.msg || 'Failed to update status');
		}
	};

	const handleLogout = () => {
		localStorage.removeItem('token');
		localStorage.removeItem('userName');
		navigate('/login');
	};

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		return date.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	};

	return (
		<div className="tasks-container">
			<div className="tasks-header">
				<h1>📝 My Tasks</h1>
				<div className="user-info">
					{userName && <span className="user-name">Hello, {userName}! 👋</span>}
					<button className="btn btn-danger btn-small" onClick={handleLogout}>
						🚪 Logout
					</button>
				</div>
			</div>

			<div className="add-task-card">
				<h3>➕ Add New Task</h3>
				{error && <div className="error-message">❌ {error}</div>}
				<form onSubmit={handleAdd}>
					<div className="form-group">
						<input
							placeholder="Task title (required)"
							value={newTask.title}
							onChange={e => setNewTask({ ...newTask, title: e.target.value })}
							required
						/>
					</div>
					<div className="form-group">
						<textarea
							placeholder="Task description (optional)"
							value={newTask.description}
							onChange={e => setNewTask({ ...newTask, description: e.target.value })}
						/>
					</div>
					<div className="button-group">
						<button type="submit" className="btn btn-success">✨ Add Task</button>
						<button
							type="button"
							className="btn btn-secondary"
							onClick={() => {
								setNewTask({ title: '', description: '' });
								setError(null);
							}}
						>
							🗑️ Clear
						</button>
					</div>
				</form>
			</div>

			{loading ? (
				<div className="loading">
					<div className="spinner"></div>
					<p>Loading your tasks...</p>
				</div>
			) : tasks.length === 0 ? (
				<div className="empty-state">
					<div className="empty-state-icon">📋</div>
					<h3>No tasks yet</h3>
					<p>Create your first task above to get started! 🚀</p>
				</div>
			) : (
				tasks.map(task => (
					<div key={task._id} className="task-card">
						{editingId === task._id ? (
							<div className="edit-form">
								<input
									value={editingTask.title}
									onChange={e => setEditingTask({ ...editingTask, title: e.target.value })}
									placeholder="Task title"
								/>
								<textarea
									value={editingTask.description}
									onChange={e => setEditingTask({ ...editingTask, description: e.target.value })}
									placeholder="Task description"
								/>
								<div className="button-group">
									<button className="btn btn-success btn-small" onClick={() => saveEdit(task._id)}>
										💾 Save
									</button>
									<button className="btn btn-secondary btn-small" onClick={cancelEdit}>
										❌ Cancel
									</button>
								</div>
							</div>
						) : (
							<>
								<div className="task-header">
									<div style={{ flex: 1 }}>
										<div className="task-title">{task.title}</div>
										{task.description && (
											<div className="task-description">{task.description}</div>
										)}
										<div className="task-meta">
											<span className={`status-badge ${task.status === 'Completed' ? 'status-completed' : 'status-pending'}`}>
												{task.status === 'Completed' ? '✅ Completed' : '⏳ Pending'}
											</span>
											{task.createdAt && (
												<span className="task-date">📅 Created: {formatDate(task.createdAt)}</span>
											)}
										</div>
									</div>
									<div className="task-actions">
										<button
											className="btn btn-warning btn-small"
											onClick={() => toggleStatus(task)}
										>
											{task.status === 'Completed' ? '↩️ Mark Pending' : '✅ Complete'}
										</button>
										<button
											className="btn btn-primary btn-small"
											onClick={() => startEdit(task)}
										>
											✏️ Edit
										</button>
										<button
											className="btn btn-danger btn-small"
											onClick={() => handleDelete(task._id)}
										>
											🗑️ Delete
										</button>
									</div>
								</div>
							</>
						)}
					</div>
				))
			)}
		</div>
	);
}