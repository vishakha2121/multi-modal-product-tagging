import React, { useCallback } from 'react'

const DragDropZone = ({ onImageDrop }) => {
  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      onImageDrop(file)
    }
  }, [onImageDrop])

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-indigo-400 transition-colors cursor-pointer bg-gray-50"
    >
      <p className="text-gray-500">Drag & drop image here or click the upload button</p>
    </div>
  )
}

export default DragDropZone