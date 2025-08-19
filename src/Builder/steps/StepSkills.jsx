import { useState } from "react";
import { useResume } from "../../Context/ResumeContext";

export default function StepSkills() {
  const { resumeData, addSkill, removeSkill, nextStep, prevStep } = useResume();
  const [input, setInput] = useState("");

  const onAdd = () => {
    addSkill(input);
    setInput("");
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="e.g., React, TypeScript, Tailwind"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onAdd()}
        />
        <button onClick={onAdd} className="px-4 py-2 rounded-lg border">Add</button>
      </div>

      {resumeData.skills.length === 0 ? (
        <p className="text-sm text-gray-500">No skills added yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {resumeData.skills.map((s, i) => (
            <span key={`${s}-${i}`} className="inline-flex items-center gap-2 rounded-full border px-3 py-1">
              {s}
              <button className="text-red-600" onClick={() => removeSkill(i)}>×</button>
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-between">
        <button onClick={prevStep} className="px-4 py-2 rounded-lg border">Back</button>
        <button onClick={nextStep} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Next</button>
      </div>
    </div>
  );
}
