import type { ReactNode } from "react";

export type TreeNodeLevel = "COUNTRY" | "STATE" | "CITY" | "USER";

export interface TreeNodeData {
  id: string;
  name: string;
  level: TreeNodeLevel;
  children?: TreeNodeData[];
}

export interface TreeNodeComponentProps {
  node: TreeNodeData;
  onSelect: (node: TreeNodeData) => void;
  selectedNodeId?: string;
  level: number;
}

export interface TreeViewProps {
  data: TreeNodeData[];
  onSelect: (node: TreeNodeData) => void;
  selectedNodeId?: string;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  city: string;
  state: string;
  country: string;
  cityId: string;
  stateId: string;
  countryId: string;
}

export interface UserTableProps {
  users: IUser[];
  onEdit: (user: IUser) => void;
  onDelete: (id: string) => void;
}

export interface UserFormValues {
  id?: string;
  name: string;
  email: string;
  countryId: string;
  stateId: string;
  cityId: string;
}

export interface UserFormProps {
  initialData?: UserFormValues;
  onSubmit: (values: UserFormValues) => Promise<void> | void;
  loading?: boolean;
  errorMessage?: string | null;
  successMessage?: string | null;
}

export interface AppLayoutProps {
  children: ReactNode;
}
