type WaveDividerProps = {
  className?: string;
  color?: string;
  flip?: boolean;
};

export default function WaveDivider({
  className = "",
  color = "var(--color-sand-50)",
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 90"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-[60px] sm:h-[90px]"
        preserveAspectRatio="none"
      >
        <path
          d="M0,32 C240,80 480,0 720,24 C960,48 1200,88 1440,40 L1440,90 L0,90 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
