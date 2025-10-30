import Header from "../components/Header";
import Input from "../components/Input";
import Chart from "../assets/chart.svg";
import {useNavigate} from "react-router";
import PageTransition from "../components/PageTransition";
import Lock from "../assets/lock.svg";
import Button from "../components/Button";

const EditPasswordPage = () => {
  const navigate = useNavigate();

  return (
      <PageTransition direction="left">
        <div className="w-[90%] h-full max-w-md mx-auto py-5">
          <div className="flex flex-col h-full">
            <Header
                title="Edit Password"
                backButton
                onBack={() => navigate("/settings")}
            />
            <form action="" className="h-full flex flex-col justify-between">
              <div className="flex flex-col gap-5">
                <Input icon={Lock} label="Enter your old password" name="password"/>
                <Input icon={Lock} label="Enter your new password" name="password"/>
                <Input icon={Lock} label="Repeat your new password" name="password"/>
              </div>
              <Button>Save</Button>
            </form>
          </div>
        </div>
      </PageTransition>
  );
};

export default EditPasswordPage;
