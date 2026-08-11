import { useMutation } from '@tanstack/react-query'
import { analyzeSymptom } from '../api/symptom.api'

/**
 * Custom hook for symptom analysis via Claude AI
 *
 * Usage:
 *   const { mutate, data, isPending, error } = useSymptomAnalysis()
 *   mutate("I have a fever and headache")
 */
export function useSymptomAnalysis() {
  return useMutation({
    mutationFn: (symptoms) => analyzeSymptom(symptoms),
    onError: (err) => {
      console.error('Symptom analysis failed:', err)
    },
  })
}
