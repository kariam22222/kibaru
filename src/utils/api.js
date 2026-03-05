const BASE_URL = (() => {
  // Use current hostname but with backend port 5000
  const host = window.location.hostname;
  return `http://${host}:5000/api`;
})();

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/**
 * Register a new user (household or artisan).
 * @param {Object} data - Registration payload
 */
export async function registerUser(data) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Registration failed');
  return json;
}

/**
 * Login a user.
 * @param {string} email
 * @param {string} password
 */
export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Login failed');
  return json;
}

/**
 * Get all approved fundis.
 */
export async function getFundis() {
  const res = await fetch(`${BASE_URL}/fundis`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch fundis');
  return json;
}

/**
 * Get a single approved fundi by their MongoDB _id.
 * @param {string} id
 */
export async function getFundiById(id) {
  const res = await fetch(`${BASE_URL}/fundis/${id}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Fundi not found');
  return json;
}

/**
 * Admin: get high-level stats for the dashboard.
 */
export async function getAdminStats() {
  const res = await fetch(`${BASE_URL}/admin/stats`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Failed to fetch admin stats');
  }
  return json;
}

/**
 * Admin: get all pending artisan accounts awaiting approval.
 */
export async function getPendingFundis() {
  const res = await fetch(`${BASE_URL}/admin/pending-fundis`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Failed to fetch pending artisans');
  }
  return json;
}

/**
 * Admin: approve a specific artisan by id.
 */
export async function approveFundi(id) {
  const res = await fetch(`${BASE_URL}/admin/approve-fundi/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Failed to approve artisan');
  }
  return json;
}

/**
 * Create a new job (household only).
 */
export async function createJob(data) {
  const res = await fetch(`${BASE_URL}/jobs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to create job');
  return json;
}

/**
 * Get all jobs for the logged-in household.
 */
export async function getMyJobs() {
  const res = await fetch(`${BASE_URL}/jobs/my-jobs`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch jobs');
  return json;
}

/**
 * Get active jobs for household.
 */
export async function getActiveJobs() {
  const res = await fetch(`${BASE_URL}/jobs/active`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch active jobs');
  return json;
}

/**
 * Get completed jobs for household.
 */
export async function getCompletedJobs() {
  const res = await fetch(`${BASE_URL}/jobs/completed`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch completed jobs');
  return json;
}

/**
 * Get single job by ID.
 */
export async function getJobById(id) {
  const res = await fetch(`${BASE_URL}/jobs/${id}`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch job');
  return json;
}

/**
 * Cancel a job.
 */
export async function cancelJob(id) {
  const res = await fetch(`${BASE_URL}/jobs/${id}/cancel`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to cancel job');
  return json;
}

/**
 * Complete a job and add rating/review.
 */
export async function completeJob(id, data) {
  const res = await fetch(`${BASE_URL}/jobs/${id}/complete`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to complete job');
  return json;
}

/**
 * Pay for a job (M-Pesa integration placeholder).
 */
export async function payForJob(id, amount) {
  const res = await fetch(`${BASE_URL}/jobs/${id}/pay`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ amount }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to process payment');
  return json;
}

/**
 * Artisan: Get available jobs to accept.
 */
export async function getAvailableJobs() {
  const res = await fetch(`${BASE_URL}/jobs/available`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch available jobs');
  return json;
}

/**
 * Artisan: Get my assigned jobs.
 */
export async function getMyAssignments() {
  const res = await fetch(`${BASE_URL}/jobs/my-assignments`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch assignments');
  return json;
}

/**
 * Artisan: Accept a job.
 */
export async function acceptJob(id) {
  const res = await fetch(`${BASE_URL}/jobs/${id}/accept`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to accept job');
  return json;
}

/**
 * Artisan: Start a job.
 */
export async function startJob(id) {
  const res = await fetch(`${BASE_URL}/jobs/${id}/start`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to start job');
  return json;
}

/**
 * Send a message to a user.
 */
export async function sendMessage(receiverId, content, jobId = null) {
  const res = await fetch(`${BASE_URL}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ receiverId, content, jobId }),
  });
  const json = await res.json();
  if (!res.ok) {
    console.error('Send message failed:', json);
    throw new Error(json.message || json.error || 'Failed to send message');
  }
  return json;
}

/**
 * Get all conversations for the logged-in user.
 */
export async function getConversations() {
  const res = await fetch(`${BASE_URL}/messages/conversations`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch conversations');
  return json;
}

/**
 * Get conversation messages with a specific user.
 */
export async function getMessages(userId) {
  const res = await fetch(`${BASE_URL}/messages/${userId}`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch messages');
  return json;
}

/**
 * Mark a message as read.
 */
export async function markMessageAsRead(messageId) {
  const res = await fetch(`${BASE_URL}/messages/${messageId}/read`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to mark message as read');
  return json;
}

/**
 * Get count of unread messages.
 */
export async function getUnreadMessageCount() {
  const res = await fetch(`${BASE_URL}/messages/unread/count`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch unread count');
  return json;
}
