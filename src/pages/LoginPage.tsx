import { Link } from "react-router";
import BreakFastIllustration from "../assets/breakfast_Illustration.svg?react";
import Email from "../assets/email.svg";
import Lock from "../assets/lock.svg";
import Input from "../components/input.tsx";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormData } from "../utils/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch } from "../hooks/redux";
import { login } from "../redux/slices/auth";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
  const dispatch = useAppDispatch();

  const onSubmit = (data: LoginFormData) => {
    dispatch(login(data));
  };

  return (
    <PageTransition direction="right">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <form
          className="h-full flex flex-col justify-center"
          onSubmit={handleSubmit(onSubmit)}
        >
          <BreakFastIllustration className="w-full h-auto" />
          <div className="mt-3 space-y-[30px]">
            <div className="space-y-1.5 text-center">
              <div className="text-xl font-bold">Welcome back</div>
              <div className="text-gray-600 font-medium">
                Enter your login and password to login
              </div>
            </div>
            <div className="space-y-6">
              <Input
                type="text"
                icon={Email}
                label="Login"
                {...register("login")}
                error={errors.login?.message}
              />
              <Input
                type="password"
                icon={Lock}
                label="Password"
                {...register("password")}
                error={errors.password?.message}
              />
            </div>
            <Button>Login</Button>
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
