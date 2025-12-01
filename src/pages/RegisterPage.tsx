import DietIllustration from "../assets/diet_Illustration.svg?react";
import Email from "../assets/email.svg";
import Lock from "../assets/lock.svg";
import Chart from "../assets/chart.svg";
import Input from "../components/input.tsx";
import { Link } from "react-router";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { registerSchema, type RegisterFormData } from "../utils/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { register as registerAction } from "../redux/slices/auth";
import { selectLoginExists, checkLoginExists } from "../redux/slices/user.ts";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });
  const dispatch = useAppDispatch();
  const loginExists = useAppSelector(selectLoginExists);

  const onSubmit = (data: RegisterFormData) => {
    dispatch(registerAction(data));
  };

  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <form
          className="h-full flex flex-col justify-center"
          onSubmit={handleSubmit(onSubmit)}
        >
          <DietIllustration className="w-full h-auto" />
          <div className="mt-3 space-y-[30px]">
            <div className="space-y-1.5 text-center">
              <div className="text-xl font-bold">Create an account</div>
              <div className="text-gray-600 font-medium">
                Enter your information below to create your account
              </div>
            </div>
            <div className="space-y-6">
              <Input
                type="text"
                icon={Email}
                label="Login"
                {...register("login")}
                error={
                  errors.login?.message ||
                  (loginExists ? "Login already used" : undefined)
                }
                onChange={(e) => {
                  register("login").onChange(e);
                  dispatch(checkLoginExists(e.target.value));
                }}
              />
              <Input
                type="password"
                icon={Lock}
                label="Password"
                {...register("password")}
                error={errors.password?.message}
              />
              <Input
                type="number"
                icon={Chart}
                label="Daily calorie"
                {...register("dailyCalorie", { valueAsNumber: true })}
                error={errors.dailyCalorie?.message}
              />
            </div>
            <Button>Register</Button>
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
