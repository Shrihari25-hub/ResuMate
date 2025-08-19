import { useResume } from "../../Context/ResumeContext";

export default function StepEducation() {
  const { resumeData, addEducation, updateEducation, removeEducation, nextStep, prevStep } = useResume();

  return (
    <div className="space-y-4">
      {resumeData.education.map((ed, idx) => (
        <div key={ed.id} className="rounded-xl border p-4 space-y-3 bg-white">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Education {idx + 1}</h4>
            {resumeData.education.length > 1 && (
              <button className="text-sm text-red-600 hover:underline" onClick={() => removeEducation(ed.id)}>
                Remove
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input label="School / University" value={ed.school} onChange={(v) => updateEducation(ed.id, "school", v)} />
            <Input label="Degree " value={ed.degree} onChange={(v) => updateEducation(ed.id, "degree", v)} />
            <Input label="Location" value={ed.location} onChange={(v) => updateEducation(ed.id, "location", v)} />
            <Input label="Start Date" value={ed.startDate} onChange={(v) => updateEducation(ed.id, "startDate", v)} />
            <Input label="End Date" value={ed.endDate} onChange={(v) => updateEducation(ed.id, "endDate", v)} />
            <Input label="Grade / CGPA" value={ed.grade} onChange={(v) => updateEducation(ed.id, "grade", v)} />
          </div>
        </div>
      ))}

      <div className="flex gap-3">
        <button onClick={addEducation} className="px-3 py-2 rounded-lg border">
          + Add Education
        </button>
      </div>

      <div className="flex justify-between">
        <button onClick={prevStep} className="px-4 py-2 rounded-lg border">Back</button>
        <button onClick={nextStep} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Next</button>
      </div>
    </div>
  );
}

function Input({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="text-sm text-gray-700">{label}</span>
      <input
        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
