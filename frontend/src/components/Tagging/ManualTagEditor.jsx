import React from 'react'
import TagInput from './TagInput'

const ManualTagEditor = ({ productId, initialTags, onSave }) => {
  const [tags, setTags] = React.useState(initialTags || [])

  const handleSave = () => {
    onSave(productId, tags)
  }

  return (
    <div className="mt-4">
      <TagInput tags={tags} setTags={setTags} suggestions={[]} />
      <button onClick={handleSave} className="mt-3 btn-primary text-sm">Save Tags</button>
    </div>
  )
}

export default ManualTagEditor