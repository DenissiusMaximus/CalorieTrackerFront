import {ofType} from "redux-observable";
import {switchMap, from, map, of, catchError} from "rxjs";
import type {AppEpic} from "../redux/store";
import FoodRepository from "../repositories/food/FoodRepository.ts";
import {
    createFoodRequest,
    createFoodSuccess,
    createFoodFailure, searchFoodRequest, searchFoodSuccess, searchFoodFailure
} from "../redux/slices/food";

export const createFoodEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(createFoodRequest.type),
        switchMap((action) =>
            from(FoodRepository.createFood(action.payload)).pipe(
                map((data) => createFoodSuccess(data.foodItemFull.createFoodItemFull)),
                catchError((err) => of(createFoodFailure(err.message)))
            )
        )
    );

export const searchFoodEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(searchFoodRequest.type),
        switchMap((action) =>
            from(FoodRepository.searchFood({ name: action.payload })
                ).pipe(
                map((data) => searchFoodSuccess(data.foodItemFull.searchFoodItemFullByName)),
                catchError((err) => of(searchFoodFailure(err.message)))
            ))
    );
