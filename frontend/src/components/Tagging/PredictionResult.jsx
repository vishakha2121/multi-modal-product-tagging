import React from 'react'
import { motion } from 'framer-motion'

const PredictionResult = ({ tags, onAccept, onReject }) => {
  if (!tags.length) return null
  return (
    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
      <h4 className="font-semibold text-indigo-800 mb-2">✨ AI Predicted Tags</h4>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map(tag => (
          <span key={tag} className="bg-indigo-200 text-indigo-900 px-3 py-1 rounded-full text-sm">{tag}</span>
        ))}
      </div>
      <div className="flex gap-3">
        <button onClick={onAccept} className="btn-primary text-sm">Accept All</button>
        <button onClick={onReject} className="btn-secondary text-sm">Reject</button>
      </div>
    </motion.div>
  )
}

export default PredictionResult