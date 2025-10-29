import ActionSheet from "./ActionSheet";

const DeleteAccountAction = () => {
  return (
    <ActionSheet
      title="Delete account"
      description="Are you sure you want to delete your account?"
      actions={[
        {
          label: "Delete",
          type: "delete",
          onClick: () => {},
        },
      ]}
    />
  );
};

export default DeleteAccountAction;
