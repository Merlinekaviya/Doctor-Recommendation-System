import { useState } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { useSymptomAnalysis } from '../hooks/useSymptomAnalysis'

const SUGGESTIONS = [
  'Fever and headache',
  'Chest pain and shortness of breath',
  'Stomach pain and nausea',
  'Joint pain and swelling',
  'Skin rash and itching',
]

export default function SymptomInput({ onResult }) {
  const [text, setText] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const { mutate, isPending } = useSymptomAnalysis()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    mutate(text, {
      onSuccess: (data) => onResult?.(data),
    })
  }

  const filtered = SUGGESTIONS.filter(s =>
    s.toLowerCase().includes(text.toLowerCase()) && text.length > 1
  )

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto">
      <div className="flex items-center gap-3 p-4 bg-white border-2 border-blue-200 rounded-2xl shadow-sm focus-within:border-blue-400 transition-colors">
        <Search className="text-blue-400 shrink-0" size={20} />
        <input
          type="text"
          value={text}
          onChange={e => { setText(e.target.value); setShowSuggestions(true) }}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          placeholder="Describe your symptoms... (e.g. fever, headache, chest pain)"
          className="flex-1 outline-none text-gray-700 placeholder-gray-400 bg-transparent text-base"
        />
        <button
          type="submit"
          disabled={isPending || !text.trim()}
          className="px-5 py-2 bg-blue-600 text-white rounded-xl font-medium text-sm
            hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed
            flex items-center gap-2 transition-colors"
        >
          {isPending ? <Loader2 size={16} className="animate-spin" /> : null}
          {isPending ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>

      {/* Autocomplete suggestions */}
      {showSuggestions && filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
          {filtered.map((s, i) => (
            <button
              key={i}
              type="button"
              onMouseDown={() => { setText(s); setShowSuggestions(false) }}
              className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </form>
  )
}
