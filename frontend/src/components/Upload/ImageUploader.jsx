import React, { useRef } from 'react'

const ImageUploader = ({ onImageSelect }) => {
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file)
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={() => fileInputRef.current.click()}
        className="btn-primary w-full"
      >
        📸 Upload Product Image
      </button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  )
}

export default ImageUploader