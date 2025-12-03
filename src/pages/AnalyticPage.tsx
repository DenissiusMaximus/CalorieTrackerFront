import Header from "../components/header.tsx";
import { getSeparatedStatistics, getStatisticsTypes } from "../utils/func.ts";
import { useEffect, useState } from "react";
import { StatisticsType } from "../utils/types.ts";
import { AnimatePresence } from "framer-motion";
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
import PeriodSelectorButton from "../components/PeriodSelectorButton.tsx";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import {
  fetchStatistics,
  selectStatistics,
} from "../redux/slices/statistics.ts";

export const AnalyticPage = () => {
  const dispatch = useAppDispatch();
  const [selectedType, setSelectedType] = useState<StatisticsType>(
    (sessionStorage
      .getItem("selectedStatisticsType")
      ?.toString() as StatisticsType) || StatisticsType.TODAY
  );
  const statistics = useAppSelector(selectStatistics);

  useEffect(() => {
    sessionStorage.setItem("selectedStatisticsType", selectedType);
  }, [selectedType]);

  useEffect(() => {
    dispatch(fetchStatistics(selectedType));
  }, [selectedType, dispatch]);

  const statisticsTypes = getStatisticsTypes();

  const {
    caloriesStatistics,
    fatsStatistics,
    proteinsStatistics,
    carbohydratesStatistics,
  } = getSeparatedStatistics(statistics, selectedType);

  return (
    <div className="w-full h-full">
      <Header title="Analytics" />
      <AnimatePresence initial={false}>
        <div
          className="bg-[#f8f8ff] h-[44px] rounded-md flex flex-row items-center justify-between px-2 gap-2 overflow-x-auto scrollbar-hide whitespace-nowrap scroll-smooth touch-pan-x"
          id="scroll-container"
        >
          {statisticsTypes.map((st, index) => {
            return (
              <PeriodSelectorButton
                key={index}
                title={st.label}
                value={st.value}
                selected={selectedType === st.value}
                onClick={(type) => setSelectedType(type)}
              />
            );
          })}
        </div>
      </AnimatePresence>
      <div className="mt-2 space-y-4 overflow-y-auto scrollbar-hide scrollbar-smooth h-[calc(100vh-230px)]">
        <StatisticsChart
          title="Calories"
          type={selectedType}
          data={caloriesStatistics}
          color="#f45d01"
        />
        <StatisticsChart
          title="Fats"
          type={selectedType}
          data={fatsStatistics}
          color="#347fc4"
        />
        <StatisticsChart
          title="Proteins"
          type={selectedType}
          data={proteinsStatistics}
          color="#a31621"
        />
        <StatisticsChart
          title="Carbohydrates"
          type={selectedType}
          data={carbohydratesStatistics}
          color="#dcbf85"
        />
      </div>
    </div>
  );
};

interface ChartPoint {
  x: string;
  y: number;
}

interface ChartBlockProps {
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
}: ChartBlockProps) => {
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
