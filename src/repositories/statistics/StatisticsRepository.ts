import { axiosGraph } from "../../utils/axios";
import { getDateByStatisticsType } from "../../utils/func";
import {
  GET_LAST_YEAR_STATISTICS_QUERY,
  GET_STATISTICS_BY_DATES_QUERY,
} from "../../utils/gql";
import {
  type StatisticsInput,
  type GetStatisticsByDatesGraphQLResponse,
  StatisticsType,
  type GetLastYearStatisticsGraphQLResponse,
} from "../../utils/types";
import type { IStatisticsRepository } from "./IStatisticsRepository";

export class StatisticsRepository implements IStatisticsRepository {
  async getStatistics(
    stats: StatisticsInput
  ): Promise<
    GetLastYearStatisticsGraphQLResponse | GetStatisticsByDatesGraphQLResponse
  > {
    if (stats.type === StatisticsType.YEAR) {
      return await axiosGraph(GET_LAST_YEAR_STATISTICS_QUERY);
    }

    const from = getDateByStatisticsType(stats.to, stats.type)
      .toISOString()
      .split("T")[0];

    return await axiosGraph(GET_STATISTICS_BY_DATES_QUERY, {
      from,
      to:
        stats.type === StatisticsType.YESTERDAY
          ? from
          : stats.to.toISOString().split("T")[0],
    });
  }
}

export default new StatisticsRepository();
