type LiveProjectButtonProps = {
  label?: string;
  onClick?: () => void;
  className?: string;
};

export default function LiveProjectButton({
  label = 'Live Project',
  onClick,
  className = '',
}: LiveProjectButtonProps) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.();
      }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-500 ease-out hover:bg-[#D7E2EA]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA] sm:px-10 sm:py-3.5 sm:text-base ${className}`}
    >
      {label}
    </button>
  );
}
