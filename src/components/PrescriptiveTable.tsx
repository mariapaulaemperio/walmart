'use client';

import React from 'react';
import { ShipmentRecommendation } from '@/data/mockData';

interface Props {
    data: ShipmentRecommendation[];
}

export default function PrescriptiveTable({ data }: Props) {
    return (
        <div className="glass-panel rounded-xl overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <span className="w-2 h-8 rounded-full" style={{ backgroundColor: '#0071CE' }}></span>
                    Optimal Shipment Recommendations
                </h2>
                <span className="px-3 py-1 text-xs font-semibold rounded-full" style={{ backgroundColor: '#FFC220', color: '#2e2e2e' }}>
                    ACTION REQUIRED
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-100 text-gray-600 text-sm uppercase tracking-wider">
                            <th className="px-6 py-4 font-medium">Shipment Date/Time</th>
                            <th className="px-6 py-4 font-medium">Store ID</th>
                            <th className="px-6 py-4 font-medium">SKU Name</th>
                            <th className="px-6 py-4 font-medium text-right">Optimal Quantity</th>
                            <th className="px-6 py-4 font-medium text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {data.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                                <td className="px-6 py-4 text-gray-700 font-medium">
                                    {item.shipmentDateTime}
                                </td>
                                <td className="px-6 py-4 text-gray-700">
                                    <span className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-700 border border-gray-300">
                                        {item.storeId}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-semibold transition-colors" style={{ color: '#0071CE' }}>
                                    {item.skuName}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <span className="text-xl font-bold" style={{ color: '#00a651' }}>
                                        {item.optimalQuantity}
                                    </span>
                                    <span className="text-xs text-gray-500 ml-1">units</span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <button
                                        className="text-white text-sm font-medium px-4 py-2 rounded-lg transition-all shadow-lg active:scale-95"
                                        style={{ backgroundColor: '#0071CE' }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#005a9e'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0071CE'}
                                    >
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
