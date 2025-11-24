import React from 'react';
import { ShipmentRecommendation } from '@/data/mockData';

interface Props {
    data: ShipmentRecommendation[];
}

export default function PrescriptiveTable({ data }: Props) {
    return (
        <div className="glass-panel rounded-xl overflow-hidden">
            <div className="p-6 border-b border-neutral-800 flex justify-between items-center">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                    Optimal Shipment Recommendations
                </h2>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-semibold rounded-full border border-blue-500/30">
                    ACTION REQUIRED
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-neutral-900/50 text-neutral-400 text-sm uppercase tracking-wider">
                            <th className="px-6 py-4 font-medium">Shipment Date/Time</th>
                            <th className="px-6 py-4 font-medium">Store ID</th>
                            <th className="px-6 py-4 font-medium">SKU Name</th>
                            <th className="px-6 py-4 font-medium text-right">Optimal Quantity</th>
                            <th className="px-6 py-4 font-medium text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                        {data.map((item) => (
                            <tr key={item.id} className="hover:bg-neutral-800/50 transition-colors group">
                                <td className="px-6 py-4 text-neutral-300 font-medium">
                                    {item.shipmentDateTime}
                                </td>
                                <td className="px-6 py-4 text-neutral-300">
                                    <span className="bg-neutral-800 px-2 py-1 rounded text-sm font-mono text-neutral-400 border border-neutral-700">
                                        {item.storeId}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-white font-semibold group-hover:text-blue-400 transition-colors">
                                    {item.skuName}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <span className="text-xl font-bold text-glow-green text-emerald-400">
                                        {item.optimalQuantity}
                                    </span>
                                    <span className="text-xs text-neutral-500 ml-1">units</span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 active:scale-95">
                                        Execute
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
