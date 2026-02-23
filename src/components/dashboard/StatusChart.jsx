
//------------------------------------------------------------------
//Import
//------------------------------------------------------------------
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { STATUS_COLORS } from "@/config/settings"

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  separator: "border-t border-grey my-0 mb-3 p-0",
  container: "bg-white rounded-2xl border border-gray-600 p-6",
  title: "text-lg font-semibold text-slate-900 mb-6",
  noData: "text-slate-500 text-sm text-center py-8",
  chartWrapper: "h-64",
  tooltip: {
    backgroundColor: '#1e293b',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '12px'
  },
  legendText: "text-sm text-slate-600"
};


//------------------------------------------------------------------
//
//------------------------------------------------------------------
export default function StatusChart({ status_counts }) {
  const { data = [], total = 0 } = status_counts || {};

  //
  return (
  <div className={_s.container} style={{ borderColor: "gray" }}>
    <h3 className={_s.title}>Records by Status</h3>
    <div className={_s.separator} style={{ borderColor: "gray" }} />

    {data && data.length === 0 ? (
      <p className={_s.noData}>No data available</p>
    ) : (
      <div className={_s.chartWrapper}>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={STATUS_COLORS[entry.name] || '#64748b'}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={_s.tooltip}
              formatter={(value, name) => [
                `${value} (${(value / total * 100).toFixed(1)}%)`,
                name
              ]}
            />

            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              formatter={(value) => <span className={_s.legendText}>{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )}
  </div>
  )
}
//------------------------------------------------------------------
