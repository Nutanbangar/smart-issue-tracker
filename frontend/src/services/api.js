import axios from 'axios';

const API_URL = 'http://localhost:5000/api/issues';

export const getIssues = async (params = {}) => {
  const response = await axios.get(API_URL, { params });
  return response.data;
};

export const createIssue = async (issueData) => {
  const response = await axios.post(API_URL, issueData);
  return response.data;
};

export const updateIssue = async (id, updatedData) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedData);
  return response.data;
};

export const deleteIssue = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
