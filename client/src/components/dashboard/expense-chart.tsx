import { useEffect, useRef } from "react";
import { Chart, ChartConfiguration, DoughnutController, ArcElement, Tooltip, Legend } from "chart.js";
import { expenseCategories } from "@/data/mock-data";

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

interface ExpenseChartProps {
  data: Record<string, number>;
  className?: string;
}

export default function ExpenseChart({ data, className = "" }: ExpenseChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    // Prepare data for chart
    const chartData = Object.entries(data).map(([category, amount]) => ({
      category,
      amount,
      categoryInfo: expenseCategories.find(cat => cat.id === category)
    })).filter(item => item.categoryInfo && item.amount > 0);

    const labels = chartData.map(item => item.categoryInfo?.name || item.category);
    const amounts = chartData.map(item => item.amount);
    const colors = chartData.map(item => item.categoryInfo?.color || '#6B7280');

    const config: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data: amounts,
          backgroundColor: colors,
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const value = context.parsed;
                const total = amounts.reduce((sum, amount) => sum + amount, 0);
                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0';
                return `₹${value.toFixed(0)} (${percentage}%)`;
              }
            }
          }
        },
        animation: {
          duration: 1000,
        },
        interaction: {
          intersect: false,
          mode: 'nearest'
        }
      }
    };

    chartInstance.current = new Chart(ctx, config);

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, [data]);

  const totalAmount = Object.values(data).reduce((sum, amount) => sum + amount, 0);

  return (
    <div className={`relative ${className}`}>
      <div className="w-full h-64 relative">
        <canvas ref={chartRef} className="w-full h-full" />
        {totalAmount > 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800">₹{totalAmount.toFixed(0)}</p>
              <p className="text-sm text-gray-600">Total Spent</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
