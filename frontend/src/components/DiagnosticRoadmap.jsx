import { AlertTriangle, CheckCircle, Clock, ArrowRight } from 'lucide-react'

const urgencyColor = {
  'Immediately': 'text-red-600 bg-red-50 border-red-200',
  'Within 24 hours': 'text-orange-600 bg-orange-50 border-orange-200',
  'Within 1 week': 'text-blue-600 bg-blue-50 border-blue-200',
  'When convenient': 'text-green-600 bg-green-50 border-green-200',
}

export default function DiagnosticRoadmap({ data }) {
  if (!data) return null

  return (
    <div className="space-y-6">

      {/* Emergency Banner */}
      {data.emergency && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
          <AlertTriangle className="text-red-600 mt-0.5 shrink-0" size={20} />
          <div>
            <p className="font-semibold text-red-700">Emergency — Go to ER Now</p>
            <p className="text-sm text-red-600">{data.emergency_reason}</p>
          </div>
        </div>
      )}

      {/* Primary Specialty */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <p className="text-sm text-blue-600 font-medium">See first</p>
        <p className="text-xl font-bold text-blue-800">{data.primary_specialty}</p>
      </div>

      {/* Possible Causes */}
      <div>
        <h3 className="font-semibold text-gray-700 mb-3">Possible causes</h3>
        <div className="space-y-2">
          {data.possible_causes.map((cause, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-gray-800">{cause.cause}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{cause.specialty}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                  ${cause.likelihood === 'High' ? 'bg-red-100 text-red-700' :
                    cause.likelihood === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'}`}>
                  {cause.likelihood}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Consultation Roadmap */}
      <div>
        <h3 className="font-semibold text-gray-700 mb-3">Your consultation roadmap</h3>
        <div className="space-y-3">
          {data.roadmap.map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                  {step.step}
                </div>
                {i < data.roadmap.length - 1 && (
                  <div className="w-0.5 h-full bg-blue-200 mt-1" />
                )}
              </div>
              <div className="pb-4 flex-1">
                <p className="font-semibold text-gray-800">{step.doctor_type}</p>
                <p className="text-sm text-gray-500 mt-0.5">{step.reason}</p>
                <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border mt-2 font-medium
                  ${urgencyColor[step.urgency] || 'text-gray-600 bg-gray-50 border-gray-200'}`}>
                  <Clock size={11} />
                  {step.urgency}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      {data.lifestyle_tips?.length > 0 && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
          <h3 className="font-semibold text-green-800 mb-2">While you wait</h3>
          <ul className="space-y-1">
            {data.lifestyle_tips.map((tip, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-green-700">
                <CheckCircle size={14} className="shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
