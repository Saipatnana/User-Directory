import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export type SortOption = "name-asc" | "name-desc" | "company-asc" | "company-desc";

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const SortDropdown = ({ value, onChange }: SortDropdownProps) => {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as SortOption)}>
      <SelectTrigger className="w-48 glass border-border/50">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="name-asc">Name (A–Z)</SelectItem>
        <SelectItem value="name-desc">Name (Z–A)</SelectItem>
        <SelectItem value="company-asc">Company (A–Z)</SelectItem>
        <SelectItem value="company-desc">Company (Z–A)</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default SortDropdown;
