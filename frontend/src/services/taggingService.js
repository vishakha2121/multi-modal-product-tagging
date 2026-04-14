import api from './api'

export const taggingService = {
  predict: async (productName, productDescription, imageFile) => {
    const formData = new FormData()
    formData.append('product_name', productName)
    formData.append('product_description', productDescription || '')
    formData.append('image', imageFile)
    const response = await api.post('/predict/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return response.data
  }
}