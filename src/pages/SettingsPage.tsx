import Email from "../assets/email.svg?react";
import Edit from "../assets/edit.svg?react";
import Chart from "../assets/chart.svg?react";
import Logout from "../assets/logout.svg?react";
import Trash from "../assets/trash.svg?react";
import Header from "../components/header.tsx";
import {Link} from "react-router";
import {useAppDispatch, useAppSelector} from "../hooks/redux";
import {logout} from "../redux/slices/auth";
import useModal from "../hooks/modal";
import {ModalId} from "../utils/types";
import {selectUser} from "../redux/slices/user.ts";

const SettingsPage = () => {
    const dispatch = useAppDispatch();
    const {openModal} = useModal();

    const user = useAppSelector(selectUser);

  const userCalorie = user?.dailyCalorie?.calorie ?? 2000;
  const userLogin = user?.login;

   /* const status = useAppSelector(state => state.user.mutateStatus);
    useEffect(() => {
        if (status === ActionStatus.Success) {
            dispatch(resetMutateStatus());
        }
    }, [status]);*/

    return (
        <div>
            <Header title="Settings"/>
            <div className="space-y-[5px]">
                <div className="flex items-center justify-between h-12">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6">
                            <Email className="w-full h-full fill-current"/>
                        </div>
                        <div className="font-medium text-base">Login</div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="font-semibold text-base text-brand-50">
                            {userLogin}
                        </div>
                        <button className="w-5 h-5 flex items-center justify-center">
                            <Link
                                className="w-5 h-5 flex items-center justify-center"
                                to="/settings/edit-login"
                            >
                                <Edit className="w-full h-full"/>
                            </Link>
                        </button>
                    </div>
                </div>
                <div className="flex items-center justify-between h-12">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6">
                            <Chart className="w-full h-full"/>
                        </div>
                        <div className="font-medium text-base">Daily calorie</div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="font-semibold text-base text-brand-50">
                            {userCalorie}
                        </div>
                        <Link
                            className="w-5 h-5 flex items-center justify-center"
                            to="/settings/calorie-intake"
                        >
                            <Edit className="w-full h-full"/>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="w-full h-[1px] bg-gray-300 mt-4"></div>
            <button
                className="w-full flex items-center gap-3 h-12 text-red-700"
                onClick={() => dispatch(logout())}
            >
                <div className="w-6 h-6">
                    <Logout className="w-full h-full fill-current"/>
                </div>
                <div className="font-medium text-base">Logout</div>
            </button>
            <button
                className="w-full flex items-center gap-3 h-12 text-red-700"
                onClick={() => openModal(ModalId.DeleteAccount)}
            >
                <div className="w-6 h-6">
                    <Trash className="w-full h-full fill-current"/>
                </div>
                <div className="font-medium text-base">Delete account</div>
            </button>
        </div>
    );
};

export default SettingsPage;
