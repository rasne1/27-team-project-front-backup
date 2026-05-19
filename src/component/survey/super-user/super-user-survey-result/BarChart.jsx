import { useEffect, useRef } from "react";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

const BarChart = ({ answers, totalRespondents }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const labels = answers.map((a) => {
      const percent = Math.round((a.count / totalRespondents) * 100);
      return [a.label, `${a.count}명(${percent}%)`];
    });

    const counts = answers.map((a) => a.count);

    const context = canvasRef.current.getContext("2d");

    chartRef.current = new Chart(context, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            data: counts,
            backgroundColor: "#4a90e2",
            borderRadius: 3,
            barThickness: 50,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => {
                const percent = Math.round(
                  (context.parsed.y / totalRespondents) * 100,
                );
                return `${context.parsed.y}명 (${percent}%)`;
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
            ticks: { stepSize: 10 },
            grid: { color: "#eee" },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [answers, totalRespondents]);

  return (
    <div className="chart-wrapper">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default BarChart;
