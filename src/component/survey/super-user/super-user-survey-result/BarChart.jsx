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

const BarChart = ({ answers }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const totalForQuestion = answers.reduce((sum, a) => sum + a.count, 0);

    const labels = answers.map((a) => {
      const percent =
        totalForQuestion > 0
          ? Math.round((a.count / totalForQuestion) * 100)
          : 0;
      return [a.label, `${a.count}명(${percent}%)`];
    });

    const counts = answers.map((a) => a.count);

    const ctx = canvasRef.current.getContext("2d");

    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            data: counts,

            backgroundColor: "#3b82f6",
            borderRadius: 3,
            barThickness: 50,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const percent =
                  totalForQuestion > 0
                    ? Math.round((ctx.parsed.y / totalForQuestion) * 100)
                    : 0;
                return `${ctx.parsed.y}명 (${percent}%)`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 12 } },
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
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [answers]);

  return (
    <div className={styles.chartWrapper}>
      <canvas ref={canvasRef} />
    </div>
  );
};

export default BarChart;
