import useModal from "../hooks/modal";
import { useAppDispatch } from "../hooks/redux";
import { deleteMealType } from "../redux/slices/meal-type";
import type { MealType } from "../utils/types";
import ActionSheet from "./ActionSheet";

const DeleteMealTypeAction = () => {
  const dispatch = useAppDispatch();
  const { data: currentMealType } = useModal<MealType>();

  const handleDelete = () => {
    if (!currentMealType) return;
    dispatch(deleteMealType(currentMealType.id));
  };

  return (
    <ActionSheet
      title="Delete meal type"
      description="Are you sure you want to delete this meal type?"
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

export default DeleteMealTypeAction;
