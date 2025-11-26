import React from 'react';
import PrescriptiveTable from '@/components/PrescriptiveTable';
import MetricCard from '@/components/MetricCard';
import SpoilageGauge from '@/components/SpoilageGauge';
import ProfitImpact from '@/components/ProfitImpact';
import TrendChart from '@/components/TrendChart';
import ShipmentDistributionChart from '@/components/ShipmentDistributionChart';
import AnalysisSection from '@/components/AnalysisSection';
import { mockRecommendations, mockMetrics } from '@/data/mockData';

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8 text-gray-900">
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: '#0071CE' }}>
            Warehouse Command Center
          </h1>
          <div className="mt-1">
            <p className="text-gray-600">
              Optimal Action Dashboard • <span className="font-semibold" style={{ color: '#FFC220' }}>Live Pilot Mode</span>
            </p>
            <p className="text-xs text-gray-500 mt-2 max-w-xl">
              <span className="font-semibold text-gray-700">Core Objective:</span> Deliver a Data-Driven Shipment Schedule that minimizes spoilage of perishable goods and reduces stock-outs of key non-perishable items.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-xs text-neutral-500 uppercase">Last Updated</p>
            <p className="font-mono text-sm">Nov 24, 19:15</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center">
            <span className="font-bold text-neutral-400">WM</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Section 1: Prescriptive Action (Main Focus) */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          <PrescriptiveTable data={mockRecommendations} />

          {/* Secondary Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MetricCard
              title="Stock-Out Improvement"
              value={mockMetrics.stockOuts.current}
              subValue="events"
              trend={mockMetrics.stockOuts.trend}
              trendValue={`${mockMetrics.stockOuts.baseline - mockMetrics.stockOuts.current} fewer`}
              trendLabel="vs Historical Average (Last Month)"
              color="blue"
            />
            <div className="glass-panel p-6 rounded-xl flex items-center justify-between">
              <div>
                <h3 className="text-neutral-400 font-medium text-sm uppercase tracking-wide mb-2">Active Pilot Stores</h3>
                <span className="text-3xl font-bold text-white">12</span>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <span className="text-blue-400 text-xl">🏪</span>
              </div>
            </div>
          </div>

          {/* Trend Chart */}
          <TrendChart />

          {/* Shipment Distribution Chart */}
          <ShipmentDistributionChart />
        </section>

        {/* Section 2: Performance Metrics (Sidebar) */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          <AnalysisSection />
          <ProfitImpact amount={mockMetrics.profitImpact} />

          <SpoilageGauge
            current={mockMetrics.spoilageRate.current}
            baseline={mockMetrics.spoilageRate.baseline}
          />

          {/* Additional Context */}
          <div className="glass-panel p-6 rounded-xl">
            <h3 className="text-neutral-400 font-medium text-sm uppercase tracking-wide mb-4">System Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-300">Model Confidence</span>
                <span className="text-sm font-mono text-emerald-400">98.5%</span>
              </div>
              <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[98.5%]"></div>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-neutral-800">
                <span className="text-sm text-neutral-300">Data Latency</span>
                <span className="text-sm font-mono text-blue-400">45ms</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
