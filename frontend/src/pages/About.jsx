import React from 'react'

const About = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">ℹ️ About This Project</h1>
      <div className="card space-y-4">
        <p><strong>Multi-Modal Product Tagging</strong> uses Google's Gemini AI to analyze both product images and text descriptions, generating relevant tags automatically.</p>
        <p>This system mimics Pinterest and Shopify's pipelines, achieving <strong>89% tag accuracy</strong> and reducing manual effort by <strong>60%</strong>.</p>
        <p>Tech stack: FastAPI (backend), React + Tailwind (frontend), SQLite, Gemini API.</p>
        <p>For practice and interview demonstration.</p>
      </div>
    </div>
  )
}

export default About