import { ofType, combineEpics } from "redux-observable";
import { switchMap, from, map, catchError, of } from "rxjs";
import type { AppEpic } from "../redux/store";
import {
  fetchStatistics,
  fetchStatisticsFulfilled,
  fetchStatisticsRejected,
} from "../redux/slices/statistics";
import StatisticsRepository from "../repositories/statistics/StatisticsRepository";

const fetchStatisticsEpic: AppEpic = (action$, state$) =>
  action$.pipe(
    ofType(fetchStatistics.type),
    switchMap((action) =>
      from(
        StatisticsRepository.getStatistics({
          to: new Date(state$.value.mealEntry.currentDate),
          type: action.payload,
        })
      ).pipe(
        map((data) => {
          if ("lastYear" in data.statistics) {
            return fetchStatisticsFulfilled(data.statistics.lastYear);
          }

          return fetchStatisticsFulfilled(data.statistics.daily);
        }),
        catchError((error) => of(fetchStatisticsRejected(error.message)))
      )
    )
  );

export default combineEpics(fetchStatisticsEpic);
