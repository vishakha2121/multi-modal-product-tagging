import React from 'react'
import { motion } from 'framer-motion'

const StatsCard = ({ title, value, icon, color }) => {
  return (
    <motion.div whileHover={{ y: -5 }} className="bg-white rounded-2xl shadow-md p-6 border-l-8" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </motion.div>
  )
}

export default StatsCard