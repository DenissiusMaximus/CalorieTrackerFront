import { useEffect } from "react";
import useModal from "../hooks/modal";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  deleteRecipe,
  resetMutateStatus,
  selectRecipeMutateStatus,
} from "../redux/slices/recipe";
import { ActionStatus, type Recipe } from "../utils/types";
import ActionSheet from "./ActionSheet";

const DeleteRecipeAction = () => {
  const dispatch = useAppDispatch();
  const mutateStatus = useAppSelector(selectRecipeMutateStatus);
  const { data: currentRecipe } = useModal<Recipe>();

  const handleDelete = () => {
    if (!currentRecipe) return;
    dispatch(deleteRecipe(currentRecipe.id));
  };

  useEffect(() => {
    dispatch(resetMutateStatus());
  }, [dispatch]);

  useEffect(() => {
    if (mutateStatus === ActionStatus.Success) {
      dispatch(resetMutateStatus());
    }
  }, [mutateStatus, dispatch]);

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
