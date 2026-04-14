import React from 'react'
import { motion } from 'framer-motion'

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card hover:shadow-2xl transition-shadow"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
          <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.description || 'No description'}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {product.tags?.map((tag, idx) => (
              <span key={idx} className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex space-x-2">
          <button onClick={() => onEdit(product)} className="text-blue-500 hover:text-blue-700">✏️</button>
          <button onClick={() => onDelete(product.id)} className="text-red-500 hover:text-red-700">🗑️</button>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard