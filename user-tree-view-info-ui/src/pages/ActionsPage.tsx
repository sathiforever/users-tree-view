import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client";
import { AppLayout } from "../components/Layout/AppLayout";
import UserForm from "../components/User/UserForm";
import { CREATE_USER } from "../graphql/mutations/createUser";
import { UPDATE_USER } from "../graphql/mutations/updateUser";
import type { UserFormValues, IUser } from "../interface/types";

const ActionsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [initialData, setInitialData] = useState<UserFormValues | undefined>(undefined);
  const [isEditMode, setIsEditMode] = useState(false);

  const [createUser, { loading: creating, error: createError }] = useMutation(CREATE_USER, {
    onCompleted: () => {
      setSuccessMessage("User created successfully.");
      setTimeout(() => navigate("/users"), 1500);
    },
  });
  const [updateUser, { loading: updating, error: updateError }] = useMutation(UPDATE_USER, {
    onCompleted: () => {
      setSuccessMessage("User updated successfully.");
      setTimeout(() => navigate("/users"), 1500);
    },
  });

  useEffect(() => {
    const user = (location.state as { user?: IUser })?.user;
    if (user) {
      setIsEditMode(true);
      setInitialData({
        id: user.id,
        name: user.name,
        email: user.email,
        countryId: user.countryId,
        stateId: user.stateId,
        cityId: user.cityId,
      });
    } else {
      setIsEditMode(false);
      setInitialData(undefined);
    }
  }, [location.state]);

  const handleSubmit = async (values: UserFormValues) => {
    setSuccessMessage(null);
    if (isEditMode && values.id) {
      const { id, ...input } = values;
      await updateUser({ variables: { id, input } });
    } else {
      await createUser({ variables: { input: values } });
    }
  };

  const loading = creating || updating;
  const error = createError || updateError;

  return (
    <AppLayout>
      <h2>{isEditMode ? "Edit User" : "Add User"}</h2>
      <UserForm
        initialData={initialData}
        onSubmit={handleSubmit}
        loading={loading}
        errorMessage={error?.message ?? null}
        successMessage={successMessage}
      />
    </AppLayout>
  );
};

export default ActionsPage;
