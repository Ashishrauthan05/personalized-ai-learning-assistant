function getStudentKey() {
  const keyName = 'learnwise_student_key';
  let key = localStorage.getItem(keyName);
  if (!key) {
    key = crypto.randomUUID();
    localStorage.setItem(keyName, key);
  }
  return key;
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  headers.set('X-Student-Key', getStudentKey());
  const response = await fetch('/api' + path, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'The request could not be completed.');
  }
  return data;
}

export function getDashboard() {
  return request('/dashboard');
}

export function getSubjects() {
  return request('/subjects');
}

export function getSubjectProgress(subjectId) {
  return request('/subjects/' + encodeURIComponent(subjectId) + '/progress');
}

export function getTutorStatus() {
  return request('/tutor/status');
}

export function getResources() {
  return request('/resources');
}

export function getResource(id) {
  return request('/resources/' + encodeURIComponent(id));
}

export function getAdminContent(adminToken) {
  return request('/admin/content', { headers: { 'X-Admin-Token': adminToken } });
}

export function deleteResource(adminToken, resourceId) {
  return request('/admin/resources/' + encodeURIComponent(resourceId), {
    method: 'DELETE',
    headers: { 'X-Admin-Token': adminToken }
  });
}

export function uploadResource({ adminToken, subjectId, title, file }) {
  const query = new URLSearchParams({ subject_id: subjectId });
  if (title.trim()) query.set('title', title.trim());
  return fetch('/api/admin/resources/upload?' + query, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/octet-stream',
      'X-Admin-Token': adminToken,
      'X-Upload-Filename': encodeURIComponent(file.name)
    },
    body: file
  }).then(async (response) => {
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'The document could not be uploaded.');
    return data;
  });
}

export function uploadStudentResource({ subjectId, file }) {
  const query = new URLSearchParams({ subject_id: subjectId });
  return fetch('/api/student/resources/upload?' + query, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/octet-stream',
      'X-Student-Key': getStudentKey(),
      'X-Upload-Filename': encodeURIComponent(file.name)
    },
    body: file
  }).then(async (response) => {
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'The document could not be uploaded.');
    return data;
  });
}

export function getHealth() {
  return request('/health');
}

export function getIntroQuiz() {
  return request('/quizzes/intro-cs');
}

export function submitIntroQuiz(answers) {
  return request('/quizzes/intro-cs/submit', {
    method: 'POST',
    body: JSON.stringify({ answers })
  });
}

export function askTutor(question, context = {}) {
  return request('/tutor/ask', {
    method: 'POST',
    body: JSON.stringify({ question, ...context })
  });
}
