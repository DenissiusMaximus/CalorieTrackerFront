import useModal from "../hooks/modal";
import { useAppDispatch } from "../hooks/redux";
import { deleteMealEntry } from "../redux/slices/meal-entry";
import { MealEntryType, type FoodEntry } from "../utils/types";
import ActionSheet from "./ActionSheet";

const DeleteFoodEntryAction = () => {
  const dispatch = useAppDispatch();
  const { data: currentFoodEntry } = useModal<FoodEntry>();

  const handleDelete = () => {
    if (!currentFoodEntry) return;
    dispatch(
      deleteMealEntry({
        id: currentFoodEntry.foodEntryId,
        type: MealEntryType.Food,
      })
    );
  };

  return (
    <ActionSheet
      title="Delete food from meal entry"
      description="Are you sure you want to delete this food item from the meal entry?"
      actions={[
        {
          label: "Delete",
          type: "delete",
          onClick: handleDelete,
        },
      ]}
    />
  );
};

export default DeleteFoodEntryAction;
