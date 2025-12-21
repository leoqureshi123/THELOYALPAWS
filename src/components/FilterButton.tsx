import { Button } from '@/components/ui/button';

interface FilterButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export const FilterButton = ({ label, isActive, onClick }: FilterButtonProps) => {
  return (
    <Button
      variant={isActive ? 'filterActive' : 'filter'}
      size="sm"
      onClick={onClick}
      className="capitalize"
    >
      {label}
    </Button>
  );
};
