import type {
  GetLastYearStatisticsGraphQLResponse,
  GetStatisticsByDatesGraphQLResponse,
  StatisticsInput,
} from "../../utils/types";

export interface IStatisticsRepository {
  getStatistics(
    stats: StatisticsInput
  ): Promise<
    GetLastYearStatisticsGraphQLResponse | GetStatisticsByDatesGraphQLResponse
  >;
}
