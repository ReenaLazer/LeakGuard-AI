import { categorySpend, chartPalette, monthlyTrend } from "@/lib/leakguard-data";

export const trendData = {
  labels: monthlyTrend.map((m) => m.month),
  datasets: [
    {
      label: "Recurring spend",
      data: monthlyTrend.map((m) => m.amount),
      borderColor: chartPalette.primary,
      backgroundColor: "rgba(79, 70, 229, 0.14)",
      pointBackgroundColor: chartPalette.primary,
      borderWidth: 3,
      tension: 0.42,
      fill: true,
    },
  ],
};

export const trendOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false } },
    y: { border: { display: false }, ticks: { callback: (v: number | string) => `$${v}` } },
  },
};

export const categoryData = {
  labels: categorySpend.map((c) => c.category),
  datasets: [
    {
      data: categorySpend.map((c) => c.amount),
      backgroundColor: [
        chartPalette.primary,
        chartPalette.secondary,
        chartPalette.success,
        chartPalette.warning,
        chartPalette.danger,
      ],
      borderWidth: 0,
      hoverOffset: 8,
    },
  ],
};

export const categoryOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "62%",
  plugins: { legend: { position: "bottom" as const, labels: { boxWidth: 10, usePointStyle: true } } },
};