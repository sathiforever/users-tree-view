import { useState } from "react";
import { AppLayout } from "../components/Layout/AppLayout";
import { TreeView } from "../components/Tree/TreeView";
import { UserTable } from "../components/User/UserTable";
// import UserForm from "../components/User/UserForm";
import Pager from "../components/Common/Pager";
import { Loader } from "../components/Common/Loader";
import ErrorMessage from "../components/Common/ErrorMessage";
import { useUsers, type UserFilters } from "../hooks/useUsers";
import { useTree } from "../hooks/useTree";
import type { TreeNodeData } from "../interface/types";

const getFiltersFromNode = (node: TreeNodeData): UserFilters => {
  switch (node.level) {
    case "COUNTRY":
      return { countryId: node.id };
    case "STATE":
      return { stateId: node.id };
    case "CITY":
      return { cityId: node.id };
    case "USER":
      return { userId: node.id };
    default:
      return {};
  }
};

export const UsersPage = () => {
  const [filters, setFilters] = useState<UserFilters>({});
  const [selectedNodeId, setSelectedNodeId] = useState<string>("");
  const {
    users,
    page,
    totalPages,
    setPage,
    editUser,
    deleteUser,
    loading,
    error,
  } = useUsers(filters);
  const { treeData, loading: treeLoading, error: treeError } = useTree();

  const handleNodeSelect = (node: TreeNodeData) => {
    setSelectedNodeId(node.id);
    setFilters(getFiltersFromNode(node));
  };

  const isLoading = loading || treeLoading;
  const currentError = error || treeError;

  return (
    <AppLayout>
      <div style={{ display: "flex", gap: "24px" }}>
        <div style={{ width: "250px" }}>
          <TreeView data={treeData} onSelect={handleNodeSelect} selectedNodeId={selectedNodeId} />
        </div>
        <div style={{ flexGrow: 1 }}>
          <h2>Users</h2>
          {isLoading && <Loader />}
          {currentError && <ErrorMessage message={currentError.message} />}
          <UserTable users={users} onEdit={editUser} onDelete={deleteUser} />
          <Pager page={page} totalPages={totalPages} onChange={setPage} />
          {/* <UserForm onSubmit={(data) => console.log("Save user:", data)} /> */}
        </div>
      </div>
    </AppLayout>
  );
};
