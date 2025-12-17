import { useEffect, useState } from "react";
import useModal from "../hooks/modal";
import { useAppDispatch } from "../hooks/redux";
import { deleteFood } from "../redux/slices/food";
import type { FoodWithNutrition } from "../utils/types";
import ActionSheet from "./ActionSheet";

const DeleteFoodAction = () => {
  const dispatch = useAppDispatch();
  const [currentFood, setCurrentFood] = useState<FoodWithNutrition | null>(
    null
  );
  const { data } = useModal<FoodWithNutrition>();

  useEffect(() => {
    if (data) {
      setCurrentFood(data);
    }
  }, [data]);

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
