import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Home = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Multi-Modal Product Tagging
      </h1>
      <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
        Automatically tag e-commerce products using both image and text with Gemini AI.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link to="/tag" className="btn-primary">Start Tagging →</Link>
        <Link to="/dashboard" className="btn-secondary">View Dashboard</Link>
      </div>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="card">
          <div className="text-4xl mb-2">🎯</div>
          <h3 className="font-bold">89% Accuracy</h3>
          <p className="text-gray-500 text-sm">State-of-the-art vision-language model</p>
        </div>
        <div className="card">
          <div className="text-4xl mb-2">⚡</div>
          <h3 className="font-bold">60% Less Effort</h3>
          <p className="text-gray-500 text-sm">Reduce manual tagging work</p>
        </div>
        <div className="card">
          <div className="text-4xl mb-2">🖼️+📝</div>
          <h3 className="font-bold">Multi-Modal</h3>
          <p className="text-gray-500 text-sm">Image + Text understanding</p>
        </div>
      </div>
    </motion.div>
  )
}

export default Home