import React from 'react';

interface Props {
    amount: number;
}

export default function ProfitImpact({ amount }: Props) {
    const formattedAmount = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(amount);

    return (
        <div className="glass-panel p-8 rounded-xl relative overflow-hidden flex flex-col justify-center items-center text-center border-emerald-500/30 border">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent pointer-events-none"></div>

            <h3 className="text-emerald-400 font-medium text-sm uppercase tracking-widest mb-4 z-10">
                Estimated Profit Impact
            </h3>

            <div className="relative z-10">
                <span className="text-5xl md:text-6xl font-bold text-white tracking-tight text-glow-green">
                    {formattedAmount}
                </span>
            </div>

            <p className="mt-4 text-neutral-400 text-sm max-w-xs z-10">
                Total saved in Pilot from reduced spoilage & recaptured sales.
            </p>
        </div>
    );
}
