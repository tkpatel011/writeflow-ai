interface PillOption {
  id: string;
  label: string;
  description?: string;
  icon?: string;
}

interface PillSelectorProps {
  options: PillOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export default function PillSelector({ options, selectedId, onSelect, className = '' }: PillSelectorProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((option) => {
        const isSelected = selectedId === option.id;
        return (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className={`
              px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border
              ${isSelected 
                ? 'bg-primary border-primary text-white shadow-md shadow-primary/20 scale-[1.02]' 
                : 'bg-surface border-border text-text-secondary hover:border-primary/50 hover:text-text'
              }
            `}
            title={option.description}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
