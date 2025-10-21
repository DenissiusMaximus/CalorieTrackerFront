import Header from "../components/header";
import Input from "../components/Input";
import Chart from "../assets/chart.svg";
import { useNavigate } from "react-router";
import PageTransition from "../components/PageTransition";

export const CalorieLimitPage = () => {
  const navigate = useNavigate();

  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <div className="flex flex-col h-full">
          <Header
            title="Calorie Intake"
            backButton
            onBack={() => navigate("/settings")}
          />
          <form action="" className="h-full flex flex-col justify-between">
            <Input icon={Chart} label="Daily calorie" name="dailyCalorie" />
            <button className="w-full px-2.5 py-4 text-lg bg-brand-50 text-white rounded-[10px]">
              Save
            </button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
};
