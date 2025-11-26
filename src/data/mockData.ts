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
  profitImpact: 850000, // ₱850,000
};

export const historicalTrends = [
  { date: 'Nov 18', spoilage: 4.8, stockOuts: 12 },
  { date: 'Nov 19', spoilage: 4.5, stockOuts: 10 },
  { date: 'Nov 20', spoilage: 4.2, stockOuts: 8 },
  { date: 'Nov 21', spoilage: 3.8, stockOuts: 9 },
  { date: 'Nov 22', spoilage: 3.2, stockOuts: 5 },
  { date: 'Nov 23', spoilage: 2.8, stockOuts: 4 },
  { date: 'Nov 24', spoilage: 2.4, stockOuts: 3 },
];

export const shipmentDistribution = [
  { storeId: 'ST-104', quantity: 650 },
  { storeId: 'ST-209', quantity: 920 },
  { storeId: 'ST-315', quantity: 50 },
  { storeId: 'ST-402', quantity: 400 },
  { storeId: 'ST-505', quantity: 280 },
];
