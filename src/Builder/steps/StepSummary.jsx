import { useResume } from "../../Context/ResumeContext";

export default function StepSummary() {
  const { resumeData, setSummary, prevStep,nextStep } = useResume();

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm text-gray-700">Professional Summary</span>
        <textarea
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          rows={8}
          placeholder="2–4 lines summarizing your experience, strengths, and achievements."
          value={resumeData.summary}
          onChange={(e) => setSummary(e.target.value)}
        />
      </label>

      <div className="flex justify-between">
        <button onClick={prevStep} className="px-4 py-2 rounded-lg border">Back</button>
        <button onClick={nextStep} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Next</button>
        
      </div>
    </div>
  );
}
