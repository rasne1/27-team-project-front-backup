import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Chart.js에 필요한 요소 등록
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const BarChart = () => {
  // 1. 옵션 설정 (디자인 및 동작)
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top", // 범례 위치
      },
      title: {
        display: true,
        text: "듣고 싶은 과목",
      },
    },
  };

  // 2. 데이터 설정
  const data = {
    labels: ["Java", "Spring", "React", "DB", "Azure"],
    datasets: [
      {
        label: "비율(%)",
        data: [5, 20, 30, 25, 20],
        backgroundColor: "rgba(54, 162, 235, 0.5)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div
      style={{
        width: "400px",
        height: "400px",
        margin: "0 auto",
      }}
    >
      <Bar options={options} data={data} width={100} height={100} />
    </div>
  );
};

export default BarChart;
