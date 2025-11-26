import React from 'react';

interface Props {
    amount: number;
}

export default function ProfitImpact({ amount }: Props) {
    const formattedAmount = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'PHP',
        maximumFractionDigits: 0,
    }).format(amount);

    return (
        <div className="glass-panel p-8 rounded-xl relative overflow-hidden flex flex-col justify-center items-center text-center border-2 shadow-lg" style={{ borderColor: '#00a651' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom right, rgba(0, 166, 81, 0.05), transparent)' }}></div>

            <h3 className="text-gray-600 font-bold text-sm uppercase tracking-widest mb-4 z-10">
                Estimated Profit Impact
            </h3>

            <div className="relative z-10">
                <span className="text-6xl font-bold text-gray-900 tracking-tight">
                    {formattedAmount}
                </span>
            </div>

            <p className="mt-4 text-gray-600 text-sm max-w-xs z-10 font-medium">
                Total saved in Pilot from reduced spoilage & recaptured sales.
            </p>
        </div>
    );
}
