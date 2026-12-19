import { useState, useEffect } from 'react';
import { getIssues, createIssue, updateIssue, deleteIssue } from './services/api';
import './App.css';

function App() {
  const [issues, setIssues] = useState([]);
  const [allIssues, setAllIssues] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchIssues = async () => {
    try {
      setLoading(true);
      const [filteredData, totalData] = await Promise.all([
        getIssues({ status: statusFilter, priority: priorityFilter, search }),
        getIssues()
      ]);
      setIssues(filteredData);
      setAllIssues(totalData);
      setError('');
    } catch (err) {
      setError('Failed to connect to backend server. Make sure port 5000 is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, [statusFilter, priorityFilter, search]);

  const handleCreateIssue = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Please enter both title and description.');
      return;
    }
    try {
      await createIssue({ title: title.trim(), description: description.trim(), priority });
      setTitle('');
      setDescription('');
      setPriority('Medium');
      setError('');
      fetchIssues();
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating issue');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateIssue(id, { status: newStatus });
      fetchIssues();
    } catch (err) {
      setError('Error updating issue status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this issue?')) return;
    try {
      await deleteIssue(id);
      fetchIssues();
    } catch (err) {
      setError('Error deleting issue');
    }
  };

  const totalCount = allIssues.length;
  const openCount = allIssues.filter((i) => i.status === 'Open').length;
  const inProgressCount = allIssues.filter((i) => i.status === 'In Progress').length;
  const resolvedCount = allIssues.filter((i) => i.status === 'Resolved').length;

  return (
    <div className="app-container">
      <header className="header">
        <h1>Smart Issue & Bug Tracker</h1>
        <p>Track, prioritize, and resolve software issues efficiently</p>
      </header>

      <section className="stats-grid">
        <div className="stat-card total">
          <span>Total Issues</span>
          <h2>{totalCount}</h2>
        </div>
        <div className="stat-card open">
          <span>Open</span>
          <h2>{openCount}</h2>
        </div>
        <div className="stat-card progress">
          <span>In Progress</span>
          <h2>{inProgressCount}</h2>
        </div>
        <div className="stat-card resolved">
          <span>Resolved</span>
          <h2>{resolvedCount}</h2>
        </div>
      </section>

      {error && <div className="error-banner">{error}</div>}

      <section className="form-card">
        <h3>Report New Issue</h3>
        <form onSubmit={handleCreateIssue}>
          <div className="form-row">
            <input
              type="text"
              placeholder="Issue Title (e.g., Login button not working)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
            />
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
          </div>
          <textarea
            placeholder="Describe the issue and steps to reproduce..."
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit" className="btn-primary">+ Create Issue</button>
        </form>
      </section>

      <section className="filter-bar">
        <input
          type="text"
          placeholder="Search issues by title or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </section>

      <section className="issues-list">
        {loading ? (
          <p className="empty-msg">Loading issues...</p>
        ) : issues.length === 0 ? (
          <p className="empty-msg">No issues found. Create your first issue above!</p>
        ) : (
          issues.map((issue) => (
            <div key={issue._id} className="issue-card">
              <div className="issue-header">
                <h4>{issue.title}</h4>
                <div className="badges">
                  <span className={`badge priority-${issue.priority.toLowerCase()}`}>
                    {issue.priority}
                  </span>
                  <span className={`badge status-${issue.status.toLowerCase().replace(' ', '-')}`}>
                    {issue.status}
                  </span>
                </div>
              </div>
              <p className="issue-desc">{issue.description}</p>
              <div className="issue-footer">
                <span className="issue-date">
                  Created: {new Date(issue.createdAt).toLocaleDateString()}
                </span>
                <div className="issue-actions">
                  <select
                    value={issue.status}
                    onChange={(e) => handleStatusChange(issue._id, e.target.value)}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                  <button onClick={() => handleDelete(issue._id)} className="btn-delete">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default App;
