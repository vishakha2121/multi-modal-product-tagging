import React from 'react'

const TagBadge = ({ tag, onRemove }) => {
  return (
    <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
      {tag}
      {onRemove && (
        <button onClick={() => onRemove(tag)} className="text-gray-500 hover:text-red-500">×</button>
      )}
    </span>
  )
}

export default TagBadge