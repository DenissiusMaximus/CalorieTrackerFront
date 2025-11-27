import { combineEpics, ofType } from "redux-observable";
import { delay, mergeMap, of, map, takeUntil, filter } from "rxjs";

import type { AppEpic } from "../redux/store";
import {
  hideNotification,
  showNotification,
} from "../redux/slices/notifications";

export const hideNotificationEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(showNotification.type),
    mergeMap((action: ReturnType<typeof showNotification>) => {
      const { id, duration } = action.payload;

      return of(id).pipe(
        delay(duration),
        map(() => hideNotification(id)),
        takeUntil(
          action$.pipe(
            ofType(hideNotification.type),
            filter(
              (hideAction: ReturnType<typeof hideNotification>) =>
                hideAction.payload === id
            )
          )
        )
      );
    })
  );

export default combineEpics(hideNotificationEpic);
