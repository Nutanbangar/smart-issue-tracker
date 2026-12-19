const Issue = require('../models/Issue');

// Helper to capitalize first letter (e.g., 'high' -> 'High')
const formatEnum = (val) => {
  if (!val) return undefined;
  return val
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
};

exports.getIssues = async (req, res) => {
  try {
    const { status, priority, search } = req.query;
    let query = {};

    if (status && status.toLowerCase() !== 'all') {
      query.status = formatEnum(status);
    }
    if (priority && priority.toLowerCase() !== 'all') {
      query.priority = formatEnum(priority);
    }
    if (search && search.trim() !== '') {
      query.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    const issues = await Issue.find(query).sort({ createdAt: -1 });
    res.status(200).json(issues);
  } catch (error) {
    console.error('getIssues Error:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.createIssue = async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const newIssue = new Issue({
      title,
      description,
      priority: formatEnum(priority) || 'Medium',
      status: formatEnum(status) || 'Open'
    });

    await newIssue.save();
    res.status(201).json(newIssue);
  } catch (error) {
    console.error('createIssue Error:', error.message);
    res.status(400).json({ message: error.message });
  }
};

exports.updateIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    const { title, description, priority, status } = req.body;

    if (title !== undefined) issue.title = title;
    if (description !== undefined) issue.description = description;
    if (priority !== undefined) issue.priority = formatEnum(priority);
    if (status !== undefined) issue.status = formatEnum(status);

    await issue.save();
    res.status(200).json(issue);
  } catch (error) {
    console.error('updateIssue Error:', error.message);
    res.status(400).json({ message: error.message });
  }
};

exports.deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    res.status(200).json({ message: 'Issue deleted successfully' });
  } catch (error) {
    console.error('deleteIssue Error:', error.message);
    res.status(400).json({ message: error.message });
  }
};
