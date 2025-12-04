import Header from "../components/header.tsx";
import { getSeparatedStatistics, getStatisticsTypes } from "../utils/func.ts";
import { useEffect, useState } from "react";
import { ActionStatus, StatisticsType } from "../utils/types.ts";
import { AnimatePresence } from "framer-motion";
import PeriodSelectorButton from "../components/PeriodSelectorButton.tsx";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import {
  fetchStatistics,
  selectStatistics,
  selectStatisticsFetchStatus,
} from "../redux/slices/statistics.ts";
import StatisticsChart from "../components/StatisticsChart.tsx";
import GrowingIllustration from "../assets/growing_Illustration.svg?react";
import NotFound from "../components/NotFound.tsx";
import Loader from "../components/Loader.tsx";

export const AnalyticsPage = () => {
  const dispatch = useAppDispatch();
  const [selectedType, setSelectedType] = useState<StatisticsType>(
    (sessionStorage
      .getItem("selectedStatisticsType")
      ?.toString() as StatisticsType) || StatisticsType.TODAY
  );
  const statistics = useAppSelector(selectStatistics);
  const fetchStatus = useAppSelector(selectStatisticsFetchStatus);

  useEffect(() => {
    sessionStorage.setItem("selectedStatisticsType", selectedType);
  }, [selectedType]);

  useEffect(() => {
    dispatch(fetchStatistics(selectedType));
  }, [selectedType, dispatch]);

  const isLoading = fetchStatus === ActionStatus.Loading;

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
      {isLoading && statistics.length === 0 && (
        <Loader className="max-h-[calc(100dvh-230px)]" />
      )}
      {statistics.length === 0 && !isLoading && (
        <div className="max-h-[calc(100dvh-230px)] h-full flex items-center justify-center">
          <NotFound
            title={`You have no consumption history ${
              selectedType === StatisticsType.TODAY ||
              selectedType === StatisticsType.YESTERDAY
                ? "on"
                : "for"
            } ${selectedType.toLowerCase()}`}
            description="Start adding your meals to see detailed statistics about your food consumption over time"
            illustration={<GrowingIllustration />}
          />
        </div>
      )}
      {statistics.length > 0 && (
        <div className="mt-2 space-y-4 overflow-y-auto scrollbar-hide scrollbar-smooth h-[calc(100dvh-230px)]">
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
      )}
    </div>
  );
};
