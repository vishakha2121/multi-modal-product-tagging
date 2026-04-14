import React, { useState, useEffect } from 'react'
import ProductList from '../components/Product/ProductList'
import ProductForm from '../components/Product/ProductForm'
import { productService } from '../services/productService'
import toast from 'react-hot-toast'

const ProductManagement = () => {
  const [products, setProducts] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const loadProducts = async () => {
    try {
      const data = await productService.getAll()
      setProducts(data)
    } catch (err) {
      toast.error('Failed to load products')
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const handleCreate = async (product) => {
    await productService.create(product)
    toast.success('Product created')
    loadProducts()
    setShowForm(false)
  }

  const handleUpdate = async (product) => {
    await productService.update(editingProduct.id, product)
    toast.success('Product updated')
    loadProducts()
    setEditingProduct(null)
    setShowForm(false)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete product?')) {
      await productService.delete(id)
      toast.success('Deleted')
      loadProducts()
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">📦 Products</h1>
        <button onClick={() => { setEditingProduct(null); setShowForm(true) }} className="btn-primary">+ Add Product</button>
      </div>
      {showForm && (
        <div className="mb-8">
          <ProductForm initialData={editingProduct} onSubmit={editingProduct ? handleUpdate : handleCreate} onCancel={() => setShowForm(false)} />
        </div>
      )}
      <ProductList products={products} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}

export default ProductManagement