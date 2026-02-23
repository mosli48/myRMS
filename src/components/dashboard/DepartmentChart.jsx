//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { COLORS } from "@/config/settings"

//------------------------------------------------------------------
//Style
//------------------------------------------------------------------
const _s = {
  separator: "border-t border-grey my-0 mb-3 p-0",
  container: "bg-white rounded-2xl border border-slate-100 p-6",
  title: "text-lg font-semibold text-slate-900 mb-6",
  noData: "text-slate-500 text-sm text-center py-8",
  chartWrapper: "h-64 min-h-[16rem]", //"h-64",
  tooltip: {
    backgroundColor: '#1e293b',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '12px'
  },
  tooltipCursor: { fill: '#f1f5f9' },
  axisTick: { fill: '#64748b', fontSize: 12 }
};

//------------------------------------------------------------------
//Cmp: DepartmentChart
//------------------------------------------------------------------
export default function DepartmentChart({ department_counts }) {
  const data = department_counts || [];

  //
  return (
    <div className={_s.container}  style={{ borderColor: "gray", paddingBottom: 0, margin: 0, height: 380 }}>
      <h3 className={_s.title}>Records by Department</h3>
      <div className={_s.separator} style={{ borderColor: "gray" }} />

      {data.length === 0 ? (
        <p className={_s.noData}>No data available</p>
      ) : (
        <div className={_s.chartWrapper}>
          <ResponsiveContainer width="100%" height="300">
            <BarChart data={data} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={_s.axisTick} />
              <YAxis
                dataKey="name"
                type="category"
                axisLine={false}
                tickLine={false}
                tick={_s.axisTick}
                width={100}
              />

              <Tooltip contentStyle={_s.tooltip} cursor={_s.tooltipCursor} />

              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {data && data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
//------------------------------------------------------------------
