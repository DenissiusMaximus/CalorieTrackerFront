import { Link } from "react-router";
import BreakFastIllustration from "../assets/breakfast_Illustration.svg";
import Email from "../assets/email.svg";
import Lock from "../assets/lock.svg";
import Input from "../components/Input";
import PageTransition from "../components/PageTransition";

const LoginPage = () => {
  return (
    <PageTransition direction="right">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <form className="h-full flex flex-col justify-center">
          <img
            src={BreakFastIllustration}
            alt="Breakfast Illustration"
            className="w-full h-auto"
          />
          <div className="mt-3 space-y-[30px]">
            <div className="space-y-1.5 text-center">
              <div className="text-xl font-bold">Welcome back</div>
              <div className="text-gray-600 font-medium">
                Enter your email and password to login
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
            </div>
            <button className="w-full px-2.5 py-4 text-lg bg-brand-50 text-white rounded-[10px]">
              Login
            </button>
            <div className="font-medium text-base space-x-1 text-center">
              <span className=" text-gray-500">Don`t have an account?</span>
              <Link to="/register" className="text-brand-50 font-bold">
                Register
              </Link>
            </div>
          </div>
        </form>
      </div>
    </PageTransition>
  );
};

export default LoginPage;
