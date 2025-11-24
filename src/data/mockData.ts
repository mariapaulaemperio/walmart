export interface ShipmentRecommendation {
  id: string;
  shipmentDateTime: string;
  storeId: string;
  skuName: string;
  optimalQuantity: number;
  status: 'Pending' | 'Scheduled' | 'Shipped';
}

export interface PerformanceMetrics {
  spoilageRate: {
    current: number;
    baseline: number;
    trend: 'up' | 'down' | 'stable';
  };
  stockOuts: {
    current: number;
    baseline: number;
    trend: 'up' | 'down' | 'stable';
  };
  profitImpact: number;
}

export const mockRecommendations: ShipmentRecommendation[] = [
  {
    id: '1',
    shipmentDateTime: '2025-11-25 08:00 AM',
    storeId: 'ST-104',
    skuName: 'Romaine Lettuce',
    optimalQuantity: 450,
    status: 'Pending',
  },
  {
    id: '2',
    shipmentDateTime: '2025-11-25 09:30 AM',
    storeId: 'ST-209',
    skuName: 'Avocados (Hass)',
    optimalQuantity: 320,
    status: 'Pending',
  },
  {
    id: '3',
    shipmentDateTime: '2025-11-25 11:00 AM',
    storeId: 'ST-104',
    skuName: 'Strawberries (1lb)',
    optimalQuantity: 200,
    status: 'Pending',
  },
  {
    id: '4',
    shipmentDateTime: '2025-11-25 01:00 PM',
    storeId: 'ST-315',
    skuName: 'Toy X (Action Figure)',
    optimalQuantity: 50,
    status: 'Pending',
  },
  {
    id: '5',
    shipmentDateTime: '2025-11-25 02:30 PM',
    storeId: 'ST-209',
    skuName: 'Bananas (Organic)',
    optimalQuantity: 600,
    status: 'Pending',
  },
];

export const mockMetrics: PerformanceMetrics = {
  spoilageRate: {
    current: 2.4,
    baseline: 4.8,
    trend: 'down',
  },
  stockOuts: {
    current: 3,
    baseline: 12,
    trend: 'down',
  },
  profitImpact: 14500, // $14,500
};
