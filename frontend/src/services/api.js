// Centralized API service layer
// Connecting to backend running on port 8080

const BASE_URL = 'http://localhost:8080/api/v1';

let isRefreshing = false;
let refreshSubscribers = [];

const subscribeTokenRefresh = (cb) => {
  refreshSubscribers.push(cb);
};

const onRefreshed = (token) => {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
};

const getHeaders = (customHeaders = {}) => {
  const token = localStorage.getItem('jwt_token');
  const headers = { 'Content-Type': 'application/json', ...customHeaders };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
};

const apiFetch = async (endpoint, options = {}) => {
  const url = `${BASE_URL}${endpoint}`;

  if (!options.headers) {
    options.headers = getHeaders();
  } else {
    options.headers = getHeaders(options.headers);
  }

  // Include credentials to send/receive refresh token cookie
  options.credentials = 'include';

  let response = await fetch(url, options);
  
  // If 401 Unauthorized, handle token refresh
  if (response.status === 401 && endpoint !== '/auth/login' && endpoint !== '/auth/refresh') {
    if (!isRefreshing) {
      isRefreshing = true;
      try {
        const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, {
          method: 'POST',
          credentials: 'include'
        });

        if (!refreshResponse.ok) {
          throw new Error('Session expired');
        }

        const refreshData = await refreshResponse.json();
        const newAccessToken = refreshData.data.accessToken;

        localStorage.setItem('jwt_token', newAccessToken);
        isRefreshing = false;
        onRefreshed(newAccessToken);

        // Replay original request with new token
        options.headers['Authorization'] = `Bearer ${newAccessToken}`;
        response = await fetch(url, options);
      } catch (err) {
        isRefreshing = false;
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user');
        window.location.href = '/'; // or /login, depends on routing
        throw new Error('Session expired. Please log in again.');
      }
    } else {
      return new Promise((resolve) => {
        subscribeTokenRefresh((token) => {
          options.headers['Authorization'] = `Bearer ${token}`;
          resolve(fetch(url, options));
        });
      });
    }
  }

  return response;
};

const handleResponse = async (res) => {
  let data;
  try {
    data = await res.json();
  } catch (e) {
    if (!res.ok) throw new Error('Request failed');
    return null;
  }

  const statusCode = data.status || res.status;
  if (statusCode !== 200 && statusCode !== 201) {
    throw new Error(data.msg || 'Request failed');
  }
  
  return data;
};

export const apiService = {
  // --- Auth Endpoints ---
  login: async (email, password) => {
    const res = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }) // assumes LoginRequest
    });
    const response = await handleResponse(res);
    return { token: response.data.accessToken, user: response.data.user };
  },

  register: async (data) => {
    const res = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    const response = await handleResponse(res);
    return response.data;
  },

  verifyAccount: async (token) => {
    const res = await apiFetch(`/auth/verify?token=${token}`);
    const response = await handleResponse(res);
    return response.data;
  },

  getMe: async () => {
    const res = await apiFetch('/auth/me');
    const response = await handleResponse(res);
    return response.data;
  },

  logout: async () => {
    const res = await apiFetch('/auth/logout', { method: 'POST' });
    return handleResponse(res);
  },

  // --- Users Endpoints ---
  createUser: async (data) => {
    const res = await apiFetch('/users', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    const response = await handleResponse(res);
    return response.data;
  },

  createHodUser: async (data) => {
    const res = await apiFetch('/users/hod', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    const response = await handleResponse(res);
    return response.data;
  },

  getAllUsers: async () => {
    const res = await apiFetch('/users');
    const response = await handleResponse(res);
    return response.data || [];
  },



  getUnassignedStudents: async () => {
    const res = await apiFetch('/student/unassigned');
    const response = await handleResponse(res);
    return response.data || [];
  },

  getAllGuidesWithProjects: async () => {
    const res = await apiFetch('/guide/projects/all-with-projects');
    const response = await handleResponse(res);
    return response.data || [];
  },

  getUserById: async (id) => {
    const res = await apiFetch(`/users/${id}`);
    const response = await handleResponse(res);
    return response.data;
  },

  updateUserStatus: async (id, status) => {
    const res = await apiFetch(`/users/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }) // assumes single string or proper body structure, backend expects maybe string or object? Let's check UserController later if needed, but usually query params or string body
    });
    const response = await handleResponse(res);
    return response.data;
  },

  // --- Projects Endpoints ---
  getMyProjects: async () => {
    const res = await apiFetch('/projects/my');
    const response = await handleResponse(res);
    return response.data || [];
  },

  // Guide: GET /guide/projects — returns projects assigned to this guide
  getGuideProjects: async () => {
    const res = await apiFetch('/guide/projects');
    const response = await handleResponse(res);
    return response.data || [];
  },

  // Guide: GET /guide/projects/:id
  getGuideProjectById: async (id) => {
    const res = await apiFetch(`/guide/projects/${id}`);
    const response = await handleResponse(res);
    return response.data;
  },

  // HOD: GET /hod/projects — returns projects approved by guide
  getHodProjects: async () => {
    const res = await apiFetch('/hod/projects');
    const response = await handleResponse(res);
    return response.data || [];
  },

  // HOD: GET /hod/projects/:id
  getHodProjectById: async (id) => {
    const res = await apiFetch(`/hod/projects/${id}`);
    const response = await handleResponse(res);
    return response.data;
  },

  getProjectById: async (id) => {
    const res = await apiFetch(`/projects/${id}`);
    const response = await handleResponse(res);
    return response.data;
  },

  createProject: async (data) => {
    const res = await apiFetch('/projects', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    const response = await handleResponse(res);
    return response.data;
  },

  updateProject: async (id, data) => {
    const res = await apiFetch(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
    const response = await handleResponse(res);
    return response.data;
  },

  submitProject: async (id) => {
    const res = await apiFetch(`/projects/${id}/submit`, { method: 'PUT' });
    const response = await handleResponse(res);
    return response.data;
  },

  deleteProject: async (id) => {
    const res = await apiFetch(`/projects/${id}`, { method: 'DELETE' });
    const response = await handleResponse(res);
    return response.data;
  },

  getProjectApprovals: async (id) => {
    const res = await apiFetch(`/projects/${id}/approvals`);
    const response = await handleResponse(res);
    return response.data;
  },

  // --- Unified Approvals ---
  approveProject: async (id, remarks, role) => {
    const endpointRole = role === 'GUIDE' ? 'guide' : 'hod';
    const res = await apiFetch(`/${endpointRole}/projects/${id}/approve`, {
      method: 'PUT',
      body: JSON.stringify({ remarks }) // Backend ApprovalRequest field is 'remarks'
    });
    const response = await handleResponse(res);
    return response.data;
  },

  rejectProject: async (id, remarks, role) => {
    const endpointRole = role === 'GUIDE' ? 'guide' : 'hod';
    const res = await apiFetch(`/${endpointRole}/projects/${id}/reject`, {
      method: 'PUT',
      body: JSON.stringify({ remarks }) // Backend ApprovalRequest field is 'remarks'
    });
    const response = await handleResponse(res);
    return response.data;
  },

  // --- Project Members Endpoints ---
  getProjectMembers: async (projectId) => {
    const res = await apiFetch(`/projects/${projectId}/members`);
    const response = await handleResponse(res);
    return response.data;
  },

  addProjectMember: async (projectId, studentId) => {
    const res = await apiFetch(`/projects/${projectId}/members`, {
      method: 'POST',
      body: JSON.stringify({ studentId })
    });
    const response = await handleResponse(res);
    return response.data;
  },

  removeProjectMember: async (projectId, studentId) => {
    const res = await apiFetch(`/projects/${projectId}/members/${studentId}`, { method: 'DELETE' });
    const response = await handleResponse(res);
    return response.data;
  },

  // --- Dashboard Endpoints ---
  getStudentDashboard: async () => {
    const res = await apiFetch('/dashboard/student');
    const response = await handleResponse(res);
    return response.data;
  },

  getGuideDashboard: async () => {
    const res = await apiFetch('/dashboard/guide');
    const response = await handleResponse(res);
    return response.data;
  },

  getHodDashboard: async () => {
    const res = await apiFetch('/dashboard/hod');
    const response = await handleResponse(res);
    return response.data;
  }
};
