import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

// Color mapping for statuses
const COLORS = {
  'submitted': 'var(--color-primary)',
  'under_review': 'var(--color-warning)',
  'approved': 'var(--color-success)',
  'in_poc': 'var(--color-secondary)',
  'withdraw': 'var(--color-error)',
  'completed': 'var(--color-muted-foreground)',
};

// Display name mapping for statuses
const STATUS_LABELS = {
  'submitted': 'Submitted',
  'under_review': 'Under Review',
  'approved': 'Approved',
  'in_poc': 'In POC',
  'withdraw': 'Withdrawn',
  'completed': 'Completed',
};

const StatusDistributionChart = ({ statusCounts = {} }) => {
  // Prepare chart data with percentages and custom labels
  const chartData = useMemo(() => {
    const total = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);

    return Object.entries(statusCounts).map(([key, count]) => ({
      name: STATUS_LABELS[key] || key,
      value: parseFloat(((count / total) * 100).toFixed(1)), // percent
      count,
      color: COLORS[key] || 'var(--color-border)',
    }));
  }, [statusCounts]);

  // Tooltip for PieChart
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-popover-foreground">
            {`${data.name}: ${data.count} (${data.value}%)`}
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom legend below the chart
  const CustomLegend = ({ payload }) => (
    <div className="flex flex-wrap justify-center gap-3 mt-3">
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center space-x-1">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.payload.color }}></div>
          <span className="text-xs text-muted-foreground">
            {entry.payload.name} ({entry.payload.count})
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
      <h3 className="text-base font-semibold text-foreground mb-4">Status Distribution</h3>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={35}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatusDistributionChart;
