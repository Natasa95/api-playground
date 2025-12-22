import type { Stage } from "@app-types/api";
import { Spinner } from "@ui-components";

const PipelineIndicator: React.FC<{
  stage: Stage;
  isActive: boolean;
  isDone: boolean;
}> = ({ stage, isActive, isDone }) => {
  const base = "h-8 w-8 rounded-full flex items-center justify-center border transition-all";
  let content;

  switch (stage) {
    case "SENDING":
      content = (
        <div className={`${base} ${isActive ? "border-black" : "border-black/30"}`}>
          <Spinner active={isActive} />
        </div>
      );
      break;
    case "WAITING":
      content = (
        <div className={`${base} ${isActive ? "border-black" : "border-black/30"}`}>
          <div
            className={`size-3 rounded-full ${isActive ? "bg-black animate-pulse" : "bg-black/30"}`}
          />
        </div>
      );
      break;
    case "SUCCESS":
      content = (
        <div className={`${base} ${isDone || isActive ? "border-green-600" : "border-black/30"}`}>
          <span className={`${isDone || isActive ? "text-green-600" : "opacity-40"}`}>✓</span>
        </div>
      );
      break;
    case "ERROR":
      content = (
        <div className={`${base} ${isActive ? "border-red-600" : "border-black/40"}`}>
          <span className={`${isActive ? "text-red-600" : "opacity-40"}`}>!</span>
        </div>
      );
      break;
    default:
      content = (
        <div className={`${base} ${isActive ? "border-black" : "border-black/40"}`}>
          <div className={`h-6 w-6 rounded-full ${isActive ? "bg-black/60" : "bg-black/30"}`} />
        </div>
      );
  }

  return content;
};

export default PipelineIndicator;
