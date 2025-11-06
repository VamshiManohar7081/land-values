type Props = { onClick: () => void };

export default function ColorButton({ onClick }: Props) {
  return (
    <button className="color-button" onClick={onClick} aria-label="Change theme">
      🎨 Theme
    </button>
  );
}


