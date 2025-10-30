import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { deleteMealType } from "../redux/slices/meal-type";
import { selectModals } from "../redux/slices/modal";
import type { MealType } from "../utils/types";
import ActionSheet from "./ActionSheet";

const DeleteMealTypeAction = () => {
  const dispatch = useAppDispatch();
  const modals = useAppSelector(selectModals);

  const currentModal = modals.at(-1);
  const currentMealType = currentModal?.data as MealType | undefined;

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
