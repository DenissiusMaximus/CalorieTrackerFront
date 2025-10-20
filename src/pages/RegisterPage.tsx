import DietIllustration from "../assets/diet_Illustration.svg";
import Email from "../assets/email.svg";
import Lock from "../assets/lock.svg";
import Chart from "../assets/chart.svg";
import Input from "../components/Input";
import { Link } from "react-router";
import PageTransition from "../components/PageTransition";

const RegisterPage = () => {
  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <form className="h-full flex flex-col justify-center">
          <img
            src={DietIllustration}
            alt="Diet Illustration"
            className="w-full h-auto"
          />
          <div className="mt-3 space-y-[30px]">
            <div className="space-y-1.5 text-center">
              <div className="text-xl font-bold">Create an account</div>
              <div className="text-gray-600 font-medium">
                Enter your information below to create your account
              </div>
            </div>
            <div className="space-y-6">
              <Input icon={Email} label="Login" name="login" />
              <Input
                type="password"
                icon={Lock}
                label="Password"
                name="password"
              />
              <Input
                icon={Chart}
                placeholder="Daily calorie"
                name="dailyCalorie"
              />
            </div>
            <button className="w-full px-2.5 py-4 text-lg bg-brand-50 text-white rounded-[10px]">
              Register
            </button>
            <div className="font-medium text-base space-x-1 text-center">
              <span className=" text-gray-500">Already have an account?</span>
              <Link to="/login" className="text-brand-50 font-bold">
                Login
              </Link>
            </div>
          </div>
        </form>
      </div>
    </PageTransition>
  );
};

export default RegisterPage;
