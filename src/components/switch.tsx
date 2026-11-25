interface SwitchProps {
  checked: boolean;
  label: string;
  onToggle: () => void;
}

export function Switch({ checked, label, onToggle }: SwitchProps) {
  return (
    <button
      aria-checked={checked}
      aria-label={label}
      className={`rounded-pill relative h-6 w-10 shrink-0 transition-colors ${
        checked ? "bg-accent" : "bg-fill-strong"
      }`}
      onClick={onToggle}
      role="switch"
      type="button"
    >
      <span
        className={`rounded-pill absolute top-0.5 left-0.5 size-5 bg-white shadow-sm transition-transform ${
          checked ? "translate-x-4" : ""
        }`}
      />
    </button>
  );
}
