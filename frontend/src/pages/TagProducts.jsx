import React, { useState } from 'react'
import ImageUploader from '../components/Upload/ImageUploader'
import DragDropZone from '../components/Upload/DragDropZone'
import PredictionResult from '../components/Tagging/PredictionResult'
import TagInput from '../components/Tagging/TagInput'
import { taggingService } from '../services/taggingService'
import toast from 'react-hot-toast'

const TagProducts = () => {
  const [image, setImage] = useState(null)
  const [productName, setProductName] = useState('')
  const [productDesc, setProductDesc] = useState('')
  const [predictedTags, setPredictedTags] = useState([])
  const [finalTags, setFinalTags] = useState([])
  const [loading, setLoading] = useState(false)

  const handleImageSelect = (file) => {
    setImage(file)
    setPredictedTags([]) // clear previous
  }

  const handlePredict = async () => {
    if (!image || !productName) {
      toast.error('Please provide product name and image')
      return
    }
    setLoading(true)
    try {
      const result = await taggingService.predict(productName, productDesc, image)
      setPredictedTags(result.predicted_tags)
      setFinalTags(result.predicted_tags)
      toast.success(`Predicted ${result.predicted_tags.length} tags`)
    } catch (err) {
      toast.error('Prediction failed')
    } finally {
      setLoading(false)
    }
  }

  const handleAccept = () => {
    setFinalTags(predictedTags)
    toast.success('Tags accepted')
  }

  const handleReject = () => {
    setPredictedTags([])
    setFinalTags([])
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🏷️ Tag New Product</h1>
      <div className="card space-y-6">
        <div>
          <label className="block font-medium mb-1">Product Name</label>
          <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} className="w-full border rounded-lg p-2" />
        </div>
        <div>
          <label className="block font-medium mb-1">Description (optional)</label>
          <textarea value={productDesc} onChange={(e) => setProductDesc(e.target.value)} rows="2" className="w-full border rounded-lg p-2" />
        </div>
        <ImageUploader onImageSelect={handleImageSelect} />
        {image && <DragDropZone onImageDrop={handleImageSelect} />}
        {image && <p className="text-sm text-green-600">Selected: {image.name}</p>}
        <button onClick={handlePredict} disabled={loading} className="btn-primary w-full">
          {loading ? 'Analyzing...' : '🔍 Predict Tags'}
        </button>
        {predictedTags.length > 0 && (
          <PredictionResult tags={predictedTags} onAccept={handleAccept} onReject={handleReject} />
        )}
        {finalTags.length > 0 && (
          <div>
            <h3 className="font-semibold mb-2">Final Tags</h3>
            <TagInput tags={finalTags} setTags={setFinalTags} suggestions={[]} />
            <button className="mt-3 btn-primary">Save Product</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TagProducts