import React from 'react';

export default function AnalysisSection() {
    return (
        <div className="glass-panel p-6 rounded-xl border-l-4" style={{ borderColor: '#00a651' }}>
            <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center border" style={{ backgroundColor: 'rgba(0, 166, 81, 0.1)', borderColor: 'rgba(0, 166, 81, 0.3)' }}>
                    <span style={{ color: '#00a651' }} className="text-lg">✨</span>
                </div>
                <h3 className="text-gray-900 font-bold text-lg">Analytical Insights & Decision Support</h3>
            </div>

            <div className="space-y-6 text-gray-700">
                {/* Historical Context */}
                <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">Historical Context (vs Last Week)</h4>
                    <p className="text-sm">
                        Spoilage rates have improved significantly, dropping from <span className="text-gray-600">4.8%</span> to <span className="font-bold" style={{ color: '#00a651' }}>2.4%</span>. This 50% reduction validates the new "Just-in-Time" shipment logic for perishables. Stock-outs are also trending down (12 events → 3 events), stabilizing supply for high-velocity items.
                    </p>
                </div>

                {/* Deeper Interpretation */}
                <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">Trend Interpretation</h4>
                    <p className="text-sm">
                        The correlation between reduced spoilage and increased profit is strong. By shifting 30% of perishable inventory to smaller, more frequent shipments, we have minimized waste without compromising availability. The slight uptick in transport costs is outweighed by the <span style={{ color: '#00a651' }} className="font-semibold">₱850,000</span> in recovered value.
                    </p>
                </div>

                {/* Strategic Recommendation */}
                <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">Strategic Recommendation</h4>
                    <p className="text-sm">
                        <strong className="text-gray-900">Immediate Action:</strong> Prioritize the shipment to <span className="text-gray-900 font-mono bg-gray-100 px-1 rounded border border-gray-300">ST-209</span>. The predictive model indicates a surge in Avocado demand (+15% vs avg) starting at 2 PM.
                    </p>
                    <p className="text-sm mt-2">
                        <strong className="text-gray-900">Long-term:</strong> If this trend holds for 3 more days, recommend increasing the baseline safety stock for <span className="text-gray-900 italic">Avocados</span> at ST-209 by 10%.
                    </p>
                </div>

                <div className="bg-gray-100 p-4 rounded-lg border border-gray-200 flex justify-between items-center">
                    <div>
                        <span className="text-xs text-gray-600 block">Projected Weekly Savings</span>
                        <span className="text-xs font-semibold" style={{ color: '#00a651' }}>+12% vs Target</span>
                    </div>
                    <span className="text-xl font-bold text-gray-900">₱188,500.00</span>
                </div>
            </div>
        </div>
    );
}
