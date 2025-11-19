import { Pagination } from "@mui/material";

interface PagerProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const Pager = ({ page, totalPages, onChange }:PagerProps) => (
  <Pagination count={totalPages} page={page} onChange={(_, value) => onChange(value)} color="primary" shape="rounded" />
);

export default Pager;
