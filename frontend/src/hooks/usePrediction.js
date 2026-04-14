import { useState } from 'react'
import { taggingService } from '../services/taggingService'

export const usePrediction = () => {
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const predict = async (name, desc, image) => {
    setLoading(true)
    setError(null)
    try {
      const result = await taggingService.predict(name, desc, image)
      setPrediction(result)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { predict, prediction, loading, error }
}