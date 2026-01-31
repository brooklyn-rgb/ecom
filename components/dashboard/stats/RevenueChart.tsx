'use client';

import React from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Area, 
  AreaChart, 
  Line 
} from 'recharts';

/**
 * Recharts Tooltip Formatter uses these types for its internal generic.
 * We define them here to ensure perfect compatibility with the component props.
 */
type ValueType = number | string | Array<string | number>;
type NameType = string;

interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
  visitors: number;
  conversionRate: number;
}

interface RevenueChartProps {
  data: RevenueData[];
  period: 'day' | 'week' | 'month' | 'year';
}

export default function RevenueChart({ data, period }: RevenueChartProps) {
  
  /**
   * Formats the Y-Axis ticks. 
   * Handles cases where Recharts might pass a string or number.
   */
  const formatYAxis = (value: any) => {
    const num = Number(value);
    if (isNaN(num)) return `R0`;
    if (num >= 1000000) return `R${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `R${(num / 1000).toFixed(1)}K`;
    return `R${num}`;
  };

  /**
   * FIX: This signature matches the strict 'Formatter' type in 2025.
   * Both value and name must be treated as potentially undefined.
   */
  const formatTooltip = (
    value: ValueType | undefined, 
    name: NameType | undefined
  ): [string, string] => {
    // Fallback if data is missing for a specific point
    if (value === undefined || name === undefined) return ["0", "N/A"];
    
    const numValue = Number(value);

    // Matching logic based on the 'name' prop passed to Area/Line components
    if (name === 'Revenue') return [`R${numValue.toLocaleString()}`, 'Revenue'];
    if (name === 'Orders') return [numValue.toLocaleString(), 'Orders'];
    if (name === 'Conversion Rate') return [`${numValue.toFixed(2)}%`, 'Conversion Rate'];
    
    return [numValue.toString(), name];
  };

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold">Revenue Overview</h3>
          <p className="text-sm text-gray-500">
            Last {period === 'day' ? '30 days' : '12 months'}
          </p>
        </div>
        <div className="flex gap-2">
          {['day', 'week', 'month', 'year'].map((p) => (
            <button
              key={p}
              className={`px-3 py-1 rounded-full text-sm capitalize ${
                period === p ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => {
                const date = new Date(value);
                if (isNaN(date.getTime())) return value;
                if (period === 'day') return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
                if (period === 'month') return date.toLocaleDateString('en-US', { month: 'short' });
                return value;
              }}
            />
            <YAxis 
              tickFormatter={formatYAxis}
              tick={{ fontSize: 12 }}
              width={60}
            />
            <Tooltip 
              formatter={formatTooltip}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              labelFormatter={(label) => {
                const date = new Date(label);
                return isNaN(date.getTime()) ? label : date.toLocaleDateString('en-US', { dateStyle: 'long' });
              }}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#3b82f6" 
              fill="#3b82f6" 
              fillOpacity={0.1}
              strokeWidth={2}
              name="Revenue" 
            />
            <Line 
              type="monotone" 
              dataKey="orders" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={false}
              name="Orders"
            />
            <Line 
              type="monotone" 
              dataKey="conversionRate" 
              stroke="#8b5cf6" 
              strokeWidth={2}
              dot={false}
              name="Conversion Rate"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="text-center p-4 border rounded-lg">
          <div className="text-2xl font-bold text-blue-600">
            R{data.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">Total Revenue</div>
        </div>
        <div className="text-center p-4 border rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            {data.reduce((sum, item) => sum + (item.orders || 0), 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500">Total Orders</div>
        </div>
        <div className="text-center p-4 border rounded-lg">
          <div className="text-2xl font-bold text-purple-600">
            {((data.reduce((sum, item) => sum + (item.conversionRate || 0), 0) / (data.length || 1))).toFixed(2)}%
          </div>
          <div className="text-sm text-gray-500">Avg. Conversion Rate</div>
        </div>
      </div>
    </div>
  );
}
