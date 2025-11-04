import Header from "../components/header.tsx";
import Input from "../components/input.tsx";
import Chart from "../assets/chart.svg";
import { useNavigate } from "react-router";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";

const CalorieLimitPage = () => {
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
            <Button>Save</Button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
};

export default CalorieLimitPage;
