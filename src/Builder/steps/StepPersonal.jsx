import { useResume } from "../../Context/ResumeContext";

export default function StepPersonal() {
  const { resumeData, updatePersonal, nextStep } = useResume();
  const p = resumeData.personal;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Full Name" value={p.fullName} onChange={(v) => updatePersonal("fullName", v)} />
        <Input label="Title (e.g., Frontend Developer)" value={p.title} onChange={(v) => updatePersonal("title", v)} />
        <Input label="Email" value={p.email} onChange={(v) => updatePersonal("email", v)} />
        <Input label="Phone" value={p.phone} onChange={(v) => updatePersonal("phone", v)} />
        <Input label="Address" value={p.address} onChange={(v) => updatePersonal("address", v)} />
        <Input label="LinkedIn" value={p.linkedin} onChange={(v) => updatePersonal("linkedin", v)} />
       
      </div>

      <div className="flex justify-end">
        <button onClick={nextStep} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
          Next
        </button>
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
