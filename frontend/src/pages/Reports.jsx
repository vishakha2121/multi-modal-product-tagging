import React from 'react'

const Reports = () => {
  const downloadCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,Product,Tag,Confidence\nSample Shirt,Cotton,0.92\nSample Shirt,Casual,0.87"
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', 'tagging_report.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4">📄 Reports</h1>
      <div className="card">
        <p className="mb-4">Download tagging accuracy report and effort analysis.</p>
        <button onClick={downloadCSV} className="btn-primary">Download CSV Report</button>
      </div>
    </div>
  )
}

export default Reports