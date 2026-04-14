import React, { useState } from 'react'

const TagInput = ({ tags, setTags, suggestions }) => {
  const [input, setInput] = useState('')

  const handleAdd = () => {
    if (input.trim() && !tags.includes(input.trim())) {
      setTags([...tags, input.trim()])
      setInput('')
    }
  }

  const handleRemove = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove))
  }

  return (
    <div className="mt-2">
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map(tag => (
          <span key={tag} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm flex items-center gap-1">
            {tag}
            <button onClick={() => handleRemove(tag)} className="text-indigo-600 hover:text-indigo-800">×</button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add tag..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button onClick={handleAdd} className="btn-secondary">Add</button>
      </div>
    </div>
  )
}

export default TagInput