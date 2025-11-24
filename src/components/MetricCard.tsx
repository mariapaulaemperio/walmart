import React from 'react';

interface Props {
    title: string;
    value: string | number;
    subValue?: string;
    trend?: 'up' | 'down' | 'stable';
    trendValue?: string;
    trendLabel?: string;
    icon?: React.ReactNode;
    color?: 'green' | 'blue' | 'red' | 'neutral';
}

export default function MetricCard({
    title,
    value,
    subValue,
    trend,
    trendValue,
    trendLabel,
    color = 'neutral'
}: Props) {
    const getTrendColor = () => {
        if (trend === 'up') return 'text-emerald-400';
        if (trend === 'down') return 'text-rose-400';
        return 'text-neutral-400';
    };

    const getAccentColor = () => {
        switch (color) {
            case 'green': return 'bg-emerald-500';
            case 'blue': return 'bg-blue-500';
            case 'red': return 'bg-rose-500';
            default: return 'bg-neutral-500';
        }
    };

    return (
        <div className="glass-panel p-6 rounded-xl relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1 h-full ${getAccentColor()} opacity-50 group-hover:opacity-100 transition-opacity`}></div>

            <div className="flex justify-between items-start mb-4">
                <h3 className="text-neutral-400 font-medium text-sm uppercase tracking-wide">{title}</h3>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-neutral-800 border border-neutral-700 ${getTrendColor()}`}>
                        <span>{trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}</span>
                        <span>{trendValue}</span>
                    </div>
                )}
            </div>

            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white tracking-tight">{value}</span>
                {subValue && <span className="text-neutral-500 text-sm">{subValue}</span>}
            </div>

            {trendLabel && (
                <p className="mt-2 text-xs text-neutral-500">
                    {trendLabel}
                </p>
            )}
        </div>
    );
}
