import ActionSheet from "./ActionSheet";
import {useAppDispatch} from "../hooks/redux.tsx";
import {deleteUser} from "../redux/slices/user.ts";
import {logout} from "../redux/slices/auth.ts";

const DeleteAccountAction = () => {
    const dispatch = useAppDispatch();

    return (
        <ActionSheet
            title="Delete account"
            description="Are you sure you want to delete your account?"
            actions={[
                {
                    label: "Delete",
                    type: "delete",
                    onClick: () => {
                        dispatch(deleteUser());
                        dispatch(logout());
                    },
                },
            ]}
        />
    );
};

export default DeleteAccountAction;
