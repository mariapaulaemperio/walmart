'use client';

import React from 'react';

interface Props {
    current: number;
    baseline: number;
}

export default function SpoilageGauge({ current, baseline }: Props) {
    const isImprovement = current < baseline;
    const percentage = Math.min((current / (baseline * 1.5)) * 100, 100);

    return (
        <div className="glass-panel p-6 rounded-xl shadow-md">
            <div className="flex justify-between items-start mb-6">
                <h3 className="text-gray-600 font-semibold text-sm uppercase tracking-wide">Spoilage Reduction</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${isImprovement ? 'text-white' : 'bg-red-100 text-red-700'}`} style={isImprovement ? { backgroundColor: '#00a651' } : {}}>
                    {isImprovement ? 'ON TRACK' : 'ATTENTION'}
                </span>
            </div>

            <div className="relative pt-4 pb-8">
                {/* Baseline Marker */}
                <div
                    className="absolute top-0 bottom-0 w-0.5 bg-gray-400 z-10 flex flex-col items-center group"
                    style={{ left: `${(baseline / (baseline * 1.5)) * 100}%` }}
                >
                    <div className="absolute -top-6 text-xs text-gray-600 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                        Baseline: {baseline}%
                    </div>
                </div>

                {/* Bar Background */}
                <div className="h-5 bg-gray-200 rounded-full overflow-hidden w-full border border-gray-300">
                    {/* Progress Bar */}
                    <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out`}
                        style={{
                            width: `${percentage}%`,
                            background: isImprovement ? 'linear-gradient(to right, #00a651, #34d399)' : 'linear-gradient(to right, #dc2626, #f87171)'
                        }}
                    ></div>
                </div>

                <div className="flex justify-between mt-4 items-end">
                    <div>
                        <span className={`text-4xl font-bold ${isImprovement ? '' : 'text-red-600'}`} style={isImprovement ? { color: '#00a651' } : {}}>
                            {current}%
                        </span>
                        <span className="text-gray-500 text-sm ml-2 font-medium">current rate</span>
                    </div>
                    <div className="text-right">
                        <span className="text-gray-600 text-sm block font-medium">vs Baseline</span>
                        <span className="text-gray-900 font-bold text-lg">{baseline}%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
