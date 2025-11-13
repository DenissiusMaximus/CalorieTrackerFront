import Header from "../components/header.tsx";
import Input from "../components/input.tsx";
import Chart from "../assets/chart.svg";
import { useNavigate } from "react-router";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {type CaloriesLimitFormData, caloriesLimitSchema} from "../utils/validations.ts";
import {useAppDispatch} from "../hooks/redux.tsx";
import {addCalorie} from "../redux/slices/auth.ts";

const CalorieLimitPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    handleSubmit,
    register,
    formState: {errors},
  } = useForm<CaloriesLimitFormData>({
    resolver: zodResolver(caloriesLimitSchema),
  });

  const onSubmit = (data: CaloriesLimitFormData) => {
    dispatch(addCalorie(data.limit));
    navigate("/");
  }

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
              onSubmit={handleSubmit(onSubmit)}>
            <Input
                {...register("limit", { valueAsNumber: true })}
                error={errors.limit?.message}
                icon={Chart}
                label="Daily calorie"
                name="limit"/>
            <Button>Save</Button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
};

export default CalorieLimitPage;
