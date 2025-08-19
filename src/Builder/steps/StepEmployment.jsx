import { useResume } from "../../Context/ResumeContext";

export default function StepEmployment() {
  const { resumeData, addEmployment, updateEmployment, removeEmployment, nextStep, prevStep } = useResume();

  return (
    <div className="space-y-4">
      {resumeData.employment.map((job, idx) => (
        <div key={job.id} className="rounded-xl border p-4 space-y-3 bg-white">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Position {idx + 1}</h4>
            {resumeData.employment.length > 1 && (
              <button
                className="text-sm text-red-600 hover:underline"
                onClick={() => removeEmployment(job.id)}
              >
                Remove
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input label="Company" value={job.company} onChange={(v) => updateEmployment(job.id, "company", v)} />
            <Input label="Role / Title" value={job.role} onChange={(v) => updateEmployment(job.id, "role", v)} />
            <Input label="Location" value={job.location} onChange={(v) => updateEmployment(job.id, "location", v)} />
            <Input label="Start Date" value={job.startDate} onChange={(v) => updateEmployment(job.id, "startDate", v)} />
            <Input label="End Date" value={job.endDate} onChange={(v) => updateEmployment(job.id, "endDate", v)} />
          </div>
          <label className="block">
            <span className="text-sm text-gray-700">Description / Achievements</span>
            <textarea
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={4}
              value={job.description}
              onChange={(e) => updateEmployment(job.id, "description", e.target.value)}
              placeholder="Quantify impact, list key responsibilities…"
            />
          </label>
        </div>
      ))}

      <div className="flex gap-3">
        <button onClick={addEmployment} className="px-3 py-2 rounded-lg border">
          + Add Experience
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
