import Header from "../components/header";
import Input from "../components/input";
import Chart from "../assets/chart.svg";
import { useNavigate } from "react-router";
import PageTransition from "../components/page-transition";

export const CalorieLimitPage = () => {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="w-[90%] max-w-md mx-auto py-5 relative h-screen">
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
