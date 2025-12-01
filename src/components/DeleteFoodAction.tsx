import useModal from "../hooks/modal";
import { useAppDispatch } from "../hooks/redux";
import { deleteFood } from "../redux/slices/food";
import type { FoodWithNutrition } from "../utils/types";
import ActionSheet from "./ActionSheet";

const DeleteFoodAction = () => {
  const dispatch = useAppDispatch();
  const { data: currentFood } = useModal<FoodWithNutrition>();

  const handleDelete = () => {
    if (!currentFood) return;
    dispatch(deleteFood({ foodItemId: currentFood.foodItem.id }));
  };

  return (
    <ActionSheet
      title={`Delete '${currentFood?.foodItem.name}' food`}
      description="Are you sure you want to delete this food?"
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

export default DeleteFoodAction;
