import Header from "../components/header.tsx";
import Input from "../components/input.tsx";
import {useNavigate} from "react-router";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";
import Chart from "../assets/chart.svg";
import {loginOnly, type LoginOnlyFormData} from "../utils/validations.ts";
import {ActionStatus} from "../utils/types.ts";
import {useAppDispatch, useAppSelector} from "../hooks/redux.tsx";
import {changeLogin} from "../redux/slices/user.ts";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useEffect} from "react";
import {resetMutateStatus} from "../redux/slices/user.ts";

const EditLoginPage = () => {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm<LoginOnlyFormData>({
        resolver: zodResolver(loginOnly),
    });
    const dispatch = useAppDispatch();
    const onSubmit = (data: LoginOnlyFormData) => {
        dispatch(changeLogin(data.login));
    };
    const status = useAppSelector(state => state.user.mutateStatus);

    useEffect(() => {
        if (status === ActionStatus.Success) {
            dispatch(resetMutateStatus());
            navigate("/settings");
        }
    }, [status]);

    return (
        <PageTransition direction="left">
            <div className="w-[90%] h-full max-w-md mx-auto py-5">
                <div className="flex flex-col h-full">
                    <Header
                        title="Edit Login"
                        backButton
                        onBack={() => navigate("/settings")}
                    />
                    <form action="" className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
                        <Input
                            type="text"
                            icon={Chart}
                            label="Login"
                            {...register("login")}
                            error={errors.login?.message}
                        />
                        <Button>Save</Button>
                    </form>
                </div>
            </div>
        </PageTransition>
    );
};

export default EditLoginPage;
