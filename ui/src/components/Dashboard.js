import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axiosConfig';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const { logout } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (err) {
            console.error("Error fetching tasks", err);
        }
    };

    useEffect(() => { fetchTasks(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        try {
            await api.post('/tasks', { title });
            setTitle('');
            fetchTasks();
        } catch (err) { console.error("Error adding task"); }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            fetchTasks();
        } catch (err) { alert("Failed to delete task"); }
    };

    return (
        <div className="dashboard-bg">
            <div className="main-container">
                {/* Header Stats Bar */}
                <div className="dashboard-header-pro">
                    <div className="stats-left">
                        <span className="task-count-label">Task list <span>({tasks.length})</span></span>
                        <div className="badge badge-warning">⚠️ Project issues 0</div>
                        <div className="badge badge-purple">📅 Tasks to complete this week 0</div>
                    </div>
                    <button onClick={logout} className="logout-link">Logout</button>
                </div>

                {/* Main White Card */}
                <div className="task-surface">
                    {/* Filter & Action Bar */}
                    <div className="filter-bar">
                        <div className="filter-tools">
                            <span>🔍 Filters</span>
                            <span className="active-filter">default</span>
                            <span>⚙️ Options</span>
                        </div>
                        <form onSubmit={handleSubmit} className="mini-input-group">
                            <input 
                                type="text" 
                                placeholder="New Task Subject..." 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                            <button type="submit">Add Task</button>
                        </form>
                    </div>

                    {/* Table Header */}
                    <div className="table-header">
                        <div className="col-check"><input type="checkbox" readOnly /></div>
                        <div className="col-subject">Subject</div>
                        <div className="col-project">Project</div>
                        <div className="col-assignee">Assignee</div>
                        <div className="col-status">Status</div>
                        <div className="col-action"></div>
                    </div>

                    {/* Task List Rows */}
                    <div className="task-rows-container">
                        {tasks.length > 0 ? (
                            tasks.map(task => (
                                <div key={task._id} className="pro-task-row">
                                    <div className="col-check">
                                        <input type="checkbox" />
                                        <span className="mail-icon">✉️</span>
                                    </div>
                                    <div className="col-subject">
                                        <span className="task-name">{task.title}</span>
                                    </div>
                                    <div className="col-project">
                                        <span className="project-tag">General Development</span>
                                    </div>
                                    <div className="col-assignee">
                                        <div className="avatar-circle">U</div>
                                    </div>
                                    <div className="col-status">
                                        <span className={`status-pill ${task.status}`}>
                                            {task.status || 'In progress'}
                                        </span>
                                    </div>
                                    <div className="col-action">
                                        <button onClick={() => handleDelete(task._id)} className="delete-icon-btn">🗑️</button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="empty-state">No tasks found. Add your first subject above!</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
