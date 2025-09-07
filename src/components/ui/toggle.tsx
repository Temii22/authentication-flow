import { cn } from "@/lib/utils";

function Toggle({
  darkMode,
  setDarkMode,
  className,
}: {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  className?: string;
}) {
  return (
    <button
      data-slot="toggle"
      className={cn("toggle", className)}
      onClick={() => setDarkMode((prev) => !prev)}
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

export default Toggle;
