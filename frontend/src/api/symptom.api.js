import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
})


api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

/**
 * Send symptoms to Claude AI and get diagnostic roadmap
 * @param {string} symptoms - Patient's symptom description
 * @returns {Promise<RoadmapResponse>}
 */
export async function analyzeSymptom(symptoms) {
  const { data } = await api.post('/api/symptom/analyze', { symptoms })
  return data
}

export default api
