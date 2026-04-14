import React, { useEffect, useState } from 'react'
import StatsCard from '../components/Dashboard/StatsCard'
import AccuracyChart from '../components/Dashboard/AccuracyChart'
import EffortReductionChart from '../components/Dashboard/EffortReductionChart'
import { dashboardService } from '../services/dashboardService'

const Dashboard = () => {
  const [stats, setStats] = useState({ total_products: 0, total_tags: 0, total_assignments: 0 })
  const [metrics, setMetrics] = useState({ tag_accuracy_percent: 89, manual_effort_reduction_percent: 60 })

  useEffect(() => {
    dashboardService.getStats().then(setStats).catch(console.error)
    dashboardService.getAccuracyEffort().then(setMetrics).catch(console.error)
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">📊 Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard title="Total Products" value={stats.total_products} icon="📦" color="#4f46e5" />
        <StatsCard title="Total Tags" value={stats.total_tags} icon="🏷️" color="#10b981" />
        <StatsCard title="Tag Assignments" value={stats.total_assignments} icon="🔗" color="#f59e0b" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Model Performance</h2>
          <AccuracyChart />
          <p className="text-center text-gray-500 mt-2">Tag Accuracy: {metrics.tag_accuracy_percent}%</p>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Manual Effort Reduction</h2>
          <EffortReductionChart />
          <p className="text-center text-gray-500 mt-2">{metrics.manual_effort_reduction_percent}% less manual work</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard