import useModal from "../hooks/modal";
import { useAppDispatch } from "../hooks/redux";
import { deleteMealEntry } from "../redux/slices/meal-entry";
import { MealEntryType, type RecipeEntry } from "../utils/types";
import ActionSheet from "./ActionSheet";

const DeleteRecipeEntryAction = () => {
  const dispatch = useAppDispatch();
  const { data: currentRecipeEntry } = useModal<RecipeEntry>();

  const handleDelete = () => {
    if (!currentRecipeEntry) return;
    dispatch(
      deleteMealEntry({
        id: currentRecipeEntry.recipeEntryId,
        type: MealEntryType.Recipe,
      })
    );
  };

  return (
    <ActionSheet
      title="Delete recipe from meal entry"
      description="Are you sure you want to delete this recipe from the meal entry?"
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

export default DeleteRecipeEntryAction;
