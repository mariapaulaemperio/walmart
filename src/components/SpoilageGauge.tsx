import React from 'react';

interface Props {
    current: number;
    baseline: number;
}

export default function SpoilageGauge({ current, baseline }: Props) {
    const isImprovement = current < baseline;
    const percentage = Math.min((current / (baseline * 1.5)) * 100, 100); // Scale relative to baseline

    return (
        <div className="glass-panel p-6 rounded-xl">
            <div className="flex justify-between items-start mb-6">
                <h3 className="text-neutral-400 font-medium text-sm uppercase tracking-wide">Spoilage Reduction</h3>
                <span className={`px-2 py-1 rounded text-xs font-bold ${isImprovement ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {isImprovement ? 'ON TRACK' : 'ATTENTION'}
                </span>
            </div>

            <div className="relative pt-4 pb-8">
                {/* Baseline Marker */}
                <div
                    className="absolute top-0 bottom-0 w-0.5 bg-neutral-600 z-10 flex flex-col items-center group"
                    style={{ left: `${(baseline / (baseline * 1.5)) * 100}%` }}
                >
                    <div className="absolute -top-6 text-xs text-neutral-500 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        Baseline: {baseline}%
                    </div>
                </div>

                {/* Bar Background */}
                <div className="h-4 bg-neutral-800 rounded-full overflow-hidden w-full">
                    {/* Progress Bar */}
                    <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${isImprovement ? 'bg-gradient-to-r from-emerald-600 to-emerald-400' : 'bg-gradient-to-r from-rose-600 to-rose-400'}`}
                        style={{ width: `${percentage}%` }}
                    ></div>
                </div>

                <div className="flex justify-between mt-4 items-end">
                    <div>
                        <span className={`text-3xl font-bold ${isImprovement ? 'text-emerald-400 text-glow-green' : 'text-rose-400'}`}>
                            {current}%
                        </span>
                        <span className="text-neutral-500 text-sm ml-1">current rate</span>
                    </div>
                    <div className="text-right">
                        <span className="text-neutral-400 text-sm block">vs Baseline</span>
                        <span className="text-white font-medium">{baseline}%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
