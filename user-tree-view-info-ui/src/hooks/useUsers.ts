import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@apollo/client";
import { GET_USERS } from "../graphql/queries/users";
import { CREATE_USER } from "../graphql/mutations/createUser";
import { UPDATE_USER } from "../graphql/mutations/updateUser";
import { DELETE_USER } from "../graphql/mutations/deleteUser";
import type { IUser } from "../interface/types";

export interface UserFilters {
  countryId?: string;
  stateId?: string;
  cityId?: string;
  userId?: string;
}

export const useUsers = (filters: UserFilters = {}) => {
  const navigate = useNavigate();
  const [page, setPageState] = useState(1);
  const { data, loading, error, refetch } = useQuery(GET_USERS, {
    variables: filters,
    fetchPolicy: "cache-and-network",
  });

  const [createUser] = useMutation(CREATE_USER);
  const [updateUser] = useMutation(UPDATE_USER);
  const [deleteUserMutation] = useMutation(DELETE_USER);

  const users: IUser[] = data?.users || [];
  const totalPages = 1;

  const setPage = (p: number) => setPageState(p);
  const editUser = (user: IUser) => {
    // Navigate to form page with user data for editing
    navigate("/action", { state: { user } });
  };
  const deleteUser = async (id: string) => {
    await deleteUserMutation({ variables: { id } });
    await refetch(filters);
  };

  return {
    users,
    page,
    totalPages,
    setPage,
    editUser,
    deleteUser,
    createUser,
    updateUser,
    loading,
    error,
  };
};
