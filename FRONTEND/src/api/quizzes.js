import { httpRequest } from './http';

export async function apiListQuizzes() {
  return httpRequest('/quizzes', { method: 'GET' });
}

export async function apiGetQuiz(id) {
  return httpRequest(`/quizzes/${id}`, { method: 'GET' });
}

export async function apiCreateQuiz(payload) {
  return httpRequest('/quizzes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function apiUpdateQuiz(id, payload) {
  return httpRequest(`/quizzes/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}


