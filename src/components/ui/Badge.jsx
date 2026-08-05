export default function Badge({
  children,
  color = "bg-yellow-300",
}) {
  return (
    <span
      className={`
      inline-flex
      items-center
      px-4
      py-2
      rounded-full
      border-2
      border-black
      ${color}
      font-semibold
      shadow-[4px_4px_0px_black]
    `}
    >
      {children}
    </span>
  );
}