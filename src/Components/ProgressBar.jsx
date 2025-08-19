import { useResume } from "../Context/ResumeContext";

export default function ProgressBar() {
  const { progress, currentStep, TOTAL_STEPS } = useResume();
  return (
    <div className="w-full">
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium">Step {currentStep} of {TOTAL_STEPS}</span>
        <span className="tabular-nums">{progress}%</span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
