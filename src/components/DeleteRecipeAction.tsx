import useModal from "../hooks/modal";
import { useAppDispatch } from "../hooks/redux";
import { deleteRecipe } from "../redux/slices/recipe";
import type { Recipe } from "../utils/types";
import ActionSheet from "./ActionSheet";

const DeleteRecipeAction = () => {
  const dispatch = useAppDispatch();
  const { data: currentRecipe } = useModal<Recipe>();

  const handleDelete = () => {
    if (!currentRecipe) return;
    dispatch(deleteRecipe(currentRecipe.id));
  };

  return (
    <ActionSheet
      title="Delete recipe"
      description="Are you sure you want to delete this recipe?"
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

export default DeleteRecipeAction;
