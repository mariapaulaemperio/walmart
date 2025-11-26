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
        if (trend === 'up') return '#00a651';
        if (trend === 'down') return '#dc2626';
        return '#6b7280';
    };

    const getAccentColor = () => {
        switch (color) {
            case 'green': return '#00a651';
            case 'blue': return '#0071CE';
            case 'red': return '#dc2626';
            default: return '#6b7280';
        }
    };

    return (
        <div className="glass-panel p-6 rounded-xl relative overflow-hidden group shadow-md">
            <div className="absolute top-0 left-0 w-1 h-full opacity-70 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: getAccentColor() }}></div>

            <div className="flex justify-between items-start mb-4">
                <h3 className="text-gray-600 font-semibold text-sm uppercase tracking-wide">{title}</h3>
                {trend && (
                    <div className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-gray-100 border border-gray-200" style={{ color: getTrendColor() }}>
                        <span>{trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}</span>
                        <span>{trendValue}</span>
                    </div>
                )}
            </div>

            <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900 tracking-tight">{value}</span>
                {subValue && <span className="text-gray-500 text-sm font-medium">{subValue}</span>}
            </div>

            {trendLabel && (
                <p className="mt-3 text-xs text-gray-600 font-medium">
                    {trendLabel}
                </p>
            )}
        </div>
    );
}
