import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { type ChartPoint, StatisticsType } from "../utils/types";

interface StatisticsChartProps {
  title: string;
  type: StatisticsType;
  data: ChartPoint[];
  color?: string;
}

const StatisticsChart = ({
  title,
  type,
  data,
  color = "#7fb800",
}: StatisticsChartProps) => {
  const isLineRange =
    type === StatisticsType.MONTH || type === StatisticsType.YEAR;

  return (
    <div className="space-y-2">
      <h2 className="font-semibold text-[20px] text-main-color items-center justify-center flex">
        {title}
      </h2>
      <div className="w-full min-w-0">
        <ResponsiveContainer width="100%" height={260} className="select-none">
          {isLineRange ? (
            <LineChart
              className="select-none"
              data={data}
              margin={{ top: 10, right: 50, bottom: 10, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="x"
                tick={{ fontSize: 14 }}
                interval="preserveStartEnd"
              />
              <YAxis tick={{ fontSize: 14 }} />
              <Tooltip
                cursor={{ opacity: 0.1 }}
                contentStyle={{ fontSize: 16, borderRadius: 8 }}
                formatter={(value) => [value, title]}
              />
              <Line
                type="monotone"
                dataKey="y"
                stroke={color}
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          ) : (
            <BarChart
              className="select-none"
              data={data}
              margin={{ top: 10, right: 50, bottom: 10, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="x"
                tick={{ fontSize: 14 }}
                interval="preserveStartEnd"
              />
              <YAxis tick={{ fontSize: 14 }} />
              <Tooltip
                cursor={{ opacity: 0.1 }}
                contentStyle={{ fontSize: 16, borderRadius: 8 }}
                formatter={(value) => [value, title]}
              />
              <Bar
                dataKey="y"
                radius={[6, 6, 0, 0]}
                barSize={24}
                fill={color}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatisticsChart;
