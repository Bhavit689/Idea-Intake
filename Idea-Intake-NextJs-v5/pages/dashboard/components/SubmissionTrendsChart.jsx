import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const SubmissionTrendsChart = ({ chartData }) => {
  // Memoize sorted data (ensure correct chronological order)
  const sortedData = useMemo(() => {
    if (!chartData) return [];
    return [...chartData].sort((a, b) => {
      if (a.year !== b.year) return a.year - b.year;
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return months.indexOf(a.month) - months.indexOf(b.month);
    });
  }, [chartData]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const year = payload[0]?.payload?.year || "2025";
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-popover-foreground mb-2">{`${label} ${year}`}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (!chartData) return <p>Loading...</p>;
  if (chartData.length === 0) return <p>No data to display</p>;

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-foreground">Submission Trends</h3>
        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
            <span className="text-muted-foreground">Approved</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2.5 h-2.5 bg-success rounded-full"></div>
            <span className="text-muted-foreground">Completed</span>
          </div>
        </div>
      </div>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sortedData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={11} />
            <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="approved"
              stroke="var(--color-primary)"
              strokeWidth={2}
              dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5, stroke: 'var(--color-primary)', strokeWidth: 2 }}
              name="Approved"
            />
            <Line
              type="monotone"
              dataKey="completed"
              stroke="var(--color-success)"
              strokeWidth={2}
              dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5, stroke: 'var(--color-success)', strokeWidth: 2 }}
              name="Completed"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SubmissionTrendsChart;
