import Header from "../components/header.tsx";
import Input from "../components/input.tsx";
import Chart from "../assets/chart.svg";
import { useNavigate } from "react-router";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  type CaloriesLimitFormData,
  caloriesLimitSchema,
} from "../utils/validations.ts";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import {
  selectUser,
  selectUserMutateStatus,
  resetMutateStatus,
  addCalorie,
} from "../redux/slices/user.ts";
import useStatusEffect from "../hooks/status-effect.tsx";

const CalorieLimitPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  const {
    handleSubmit,
    register,
    formState: { errors },
    watch,
  } = useForm<CaloriesLimitFormData>({
    resolver: zodResolver(caloriesLimitSchema),
    defaultValues: {
      limit: user?.dailyCalorie?.calorie ?? 2000,
    },
  });

  useStatusEffect({
    selectStatus: selectUserMutateStatus,
    resetAction: resetMutateStatus,
    onSuccess: () => navigate("/settings"),
  });

  const onSubmit = (data: CaloriesLimitFormData) => {
    dispatch(addCalorie(data.limit));
  };

  const calorieLimit = watch("limit");

  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <div className="flex flex-col h-full">
          <Header
            title="Calorie Intake"
            backButton
            onBack={() => navigate("/settings")}
          />
          <form
            className="h-full flex flex-col justify-between"
            onSubmit={handleSubmit(onSubmit)}
          >
            <Input
              value={calorieLimit || ""}
              {...register("limit", { valueAsNumber: true })}
              error={errors.limit?.message}
              icon={Chart}
              label="Daily calorie"
              name="limit"
            />
            <Button>Save</Button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
};

export default CalorieLimitPage;
