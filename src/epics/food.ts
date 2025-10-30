import { type Epic, ofType } from "redux-observable";
import { switchMap, from, map, of, catchError } from "rxjs";
import type { RootState } from "../redux/store";
import FoodRepository from "../repositories/food/FoodRepository.ts";
import {
    createFoodRequest,
    createFoodSuccess,
    createFoodFailure,
    type FoodAction,
} from "../redux/slices/food";

export const createFoodEpic: Epic<FoodAction, FoodAction, RootState> = (action$) =>
    action$.pipe(
        ofType(createFoodRequest.type),
        switchMap((action) =>
            from(FoodRepository.createFood(action.payload)).pipe(
                map((data) => createFoodSuccess(data.createFood)),
                catchError((err) => of(createFoodFailure(err.message)))
            )
        )
    );
