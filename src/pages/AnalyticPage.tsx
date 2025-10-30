import Header from "../components/Header";
import {cn} from "../utils/func.ts";
import {useEffect, useState} from "react";
import {DateRanges} from "../utils/types.ts";
import {AnimatePresence, motion} from "framer-motion";
import {useDelay} from "../hooks/delay.tsx";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart, ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

export const AnalyticPage = () => {
  return (
      <div className="w-full">
        <Header title="Analytics"/>
        <ChartBlock title={"Calories"}/>
      </div>
  );
}


const ChartBlock = ({title}) => {
  const [selectedRange, setSelectedRange] = useState<DateRanges>(() => {
    const saved = sessionStorage.getItem("selectedRange");
    return saved != undefined ? (saved as DateRanges) : DateRanges.Week;
  });

  useEffect(() => {
    sessionStorage.setItem("selectedRange", selectedRange);
  }, [selectedRange]);

  if (!useDelay()) return null

  const data = [
    {x: '6:00', calories: 400},
    {x: '7:00', calories: 350},
    {x: '8:00', calories: 2500},
  ]

  return (
      <div>
        <h2 className="font-semibold text-[20px] text-main-color items-center justify-center flex">{title}</h2>
        <div className="bg-[#f8f8ff] h-[44px] rounded-md flex flex-row mx-2 items-center justify-between px-6">
          <AnimatePresence initial={false}>
            <PeriodSelectorButton title={DateRanges.Day} selectedRange={selectedRange}
                                  setSelectedRange={setSelectedRange}/>
            <PeriodSelectorButton title={DateRanges.Week} selectedRange={selectedRange}
                                  setSelectedRange={setSelectedRange}/>
            <PeriodSelectorButton title={DateRanges.Month} selectedRange={selectedRange}
                                  setSelectedRange={setSelectedRange}/>
            <PeriodSelectorButton title={DateRanges.Year} selectedRange={selectedRange}
                                  setSelectedRange={setSelectedRange}/>
            <PeriodSelectorButton title={DateRanges.All} selectedRange={selectedRange}
                                  setSelectedRange={setSelectedRange}/>
          </AnimatePresence>
        </div>
        <Charts data={data} showLimit={false}/>
      </div>
  );
};

const PeriodSelectorButton = ({title, selectedRange, setSelectedRange}) => {
  const selected = selectedRange === title;

  return (
      <div className="relative">
        {selected && (
            <motion.div
                initial={false}
                layoutId="activeBackground"
                className="absolute inset-0 bg-brand-50 rounded-md"
                transition={{type: "spring", stiffness: 500, damping: 30}}
            />
        )}

        <button
            className={cn(
                "relative z-10 font-semibold text-[18px] flex items-center justify-center cursor-pointer rounded-md py-1 px-2 w-[70px]",
                selected ? "text-white" : "text-main-color"
            )}
            onClick={() => setSelectedRange(title)}
        >
          {title}
        </button>
      </div>
  );
}

interface ChartPoint {
  x: string;
  calories: number;
}

const Charts = ({data, showLimit = true, color = "#7fb800"}: {
  data: ChartPoint,
  showLimit: boolean,
  color: string
}) => {
  const limit = 2000;

  return (
      <ResponsiveContainer width="100%" aspect={1.618}>
        <BarChart
            className="select-none"
            data={data}
            margin={{top: 5, right: 20, bottom: 5, left: 0}}
        >
          <XAxis dataKey="x"/>
          <YAxis/>
          <Bar dataKey="calories" fill={color} radius={[6, 6, 0, 0]} barSize={20}/>

          {showLimit && <ReferenceLine y={limit} stroke="red" strokeDasharray="3 3"/>}

        </BarChart>
      </ResponsiveContainer>
  )
}
