import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface ChevronIconProps {
  expanded: boolean;
}

const ChevronIcon = ({ expanded }:ChevronIconProps) =>
  expanded ? <ExpandMoreIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />;

export default ChevronIcon;
