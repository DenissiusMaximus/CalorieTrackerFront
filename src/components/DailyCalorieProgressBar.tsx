import {CircularProgressBar} from "./CircularProgressBar.tsx";

export const DailyCalorieProgressBar = ({caloriesEntered = 0, caloriesTotal = 0}) => {

  const percentage = caloriesEntered / caloriesTotal * 100;

    return <>
        <div
            className="flex items-center justify-between w-auto h-auto rounded-md border border-gray-300 space-x-2 p-3 px-5">

            <div className={"flex flex-col justify-between"}>
                <div className="text-4xl font-semibold">
                    {(caloriesTotal - caloriesEntered).toFixed(1)}
                </div>
                <div className="text-sm font-medium text-gray-600 text-right">
                    / {caloriesTotal} kcal
                </div>
                <div className="text-sm font-medium text-gray-600">
                    Calories left
                </div>
            </div>

            <CircularProgressBar percentage={percentage <= 100 ? percentage : 100} sqSize={100}/>
        </div>
    </>
}