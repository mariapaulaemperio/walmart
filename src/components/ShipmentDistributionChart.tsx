'use client';

import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { shipmentDistribution } from '@/data/mockData';

export default function ShipmentDistributionChart() {
    return (
        <div className="glass-panel p-6 rounded-xl">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-neutral-400 font-medium text-sm uppercase tracking-wide">
                    Shipment Volume by Store
                </h3>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span className="text-xs text-neutral-400">Total Units</span>
                </div>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={shipmentDistribution}
                        margin={{ top: 5, right: 20, left: -20, bottom: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis
                            dataKey="storeId"
                            stroke="#666"
                            tick={{ fill: '#888', fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#666"
                            tick={{ fill: '#888', fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            cursor={{ fill: '#333', opacity: 0.2 }}
                            contentStyle={{
                                backgroundColor: '#171717',
                                border: '1px solid #333',
                                borderRadius: '8px',
                                color: '#fff',
                            }}
                            itemStyle={{ fontSize: '12px' }}
                            labelStyle={{ color: '#888', marginBottom: '8px' }}
                        />
                        <Bar dataKey="quantity" radius={[4, 4, 0, 0]}>
                            {shipmentDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill="#3b82f6" />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
