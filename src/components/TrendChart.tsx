'use client';

import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';
import { historicalTrends } from '@/data/mockData';

export default function TrendChart() {
    return (
        <div className="glass-panel p-6 rounded-xl">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-neutral-400 font-medium text-sm uppercase tracking-wide">
                    Pilot Performance Trends (Last 7 Days)
                </h3>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span className="text-xs text-neutral-400">Spoilage %</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        <span className="text-xs text-neutral-400">Stock-Outs</span>
                    </div>
                </div>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={historicalTrends}
                        margin={{ top: 5, right: 20, left: -20, bottom: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis
                            dataKey="date"
                            stroke="#666"
                            tick={{ fill: '#888', fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            yAxisId="left"
                            stroke="#666"
                            tick={{ fill: '#888', fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            stroke="#666"
                            tick={{ fill: '#888', fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#171717',
                                border: '1px solid #333',
                                borderRadius: '8px',
                                color: '#fff',
                            }}
                            itemStyle={{ fontSize: '12px' }}
                            labelStyle={{ color: '#888', marginBottom: '8px' }}
                        />
                        <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="spoilage"
                            stroke="#34d399"
                            strokeWidth={2}
                            dot={{ fill: '#34d399', r: 4 }}
                            activeDot={{ r: 6, fill: '#fff' }}
                            name="Spoilage Rate (%)"
                        />
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="stockOuts"
                            stroke="#60a5fa"
                            strokeWidth={2}
                            dot={{ fill: '#60a5fa', r: 4 }}
                            activeDot={{ r: 6, fill: '#fff' }}
                            name="Stock-Out Events"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
