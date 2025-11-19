import { useQuery } from "@apollo/client";
import { GET_TREE } from "../graphql/queries/tree";
import type { TreeNodeData } from "../interface/types";

export const useTree = () => {
  const { data, loading, error } = useQuery(GET_TREE);
  const treeData: TreeNodeData[] = data?.tree ?? [];

  return { treeData, loading, error };
};
