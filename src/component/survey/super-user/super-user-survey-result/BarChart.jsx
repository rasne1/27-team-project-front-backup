import { useEffect, useRef } from "react";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";
import styles from "./SurveyResult.module.css";

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

const BarChart = ({ answers, datasets }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const normalizedDatasets = datasets ?? [
    { name: "", color: "#3b82f6", answers: answers ?? [] },
  ];

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();

    const allLabels = [
      ...new Set(
        normalizedDatasets.flatMap((ds) => ds.answers.map((a) => a.label)),
      ),
    ];

    const chartDatasets = normalizedDatasets.map((ds) => {
      const map = Object.fromEntries(ds.answers.map((a) => [a.label, a.count]));
      const total = ds.answers.reduce((sum, a) => sum + a.count, 0);
      return {
        label: ds.name,
        data: allLabels.map((label) => map[label] ?? 0),
        backgroundColor: ds.color ?? "#3b82f6",
        borderRadius: 3,
        barThickness: normalizedDatasets.length > 1 ? 30 : 50,
        _total: total,
      };
    });

    const ctx = canvasRef.current.getContext("2d");

    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: allLabels,
        datasets: chartDatasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const total = ctx.dataset._total ?? 0;
                const percent =
                  total > 0 ? Math.round((ctx.parsed.y / total) * 100) : 0;
                const name = ctx.dataset.label ? `${ctx.dataset.label}: ` : "";
                return `${name}${ctx.parsed.y}명 (${percent}%)`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              font: { size: 12 },
              maxRotation: 0,
              autoSkip: false,
            },
          },
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1 },
            grid: { color: "#e5e7eb" },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [normalizedDatasets]);

  return (
    <div className={styles.chartWrapper}>
      <canvas ref={canvasRef} />
    </div>
  );
};

export default BarChart;
