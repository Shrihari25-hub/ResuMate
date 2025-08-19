// src/Builder/steps/StepProjects.jsx
import { useResume } from "../../Context/ResumeContext";

export default function StepProjects() {
  const { resumeData, addProject, updateProject, removeProject,nextStep, prevStep } = useResume();
  const { projects } = resumeData;

  const handleAddProject = () => {
    addProject();
  };

  const handleRemoveProject = (id) => {
    removeProject(id);
  };

  const handleChange = (id, e) => {
    const { name, value } = e.target;
    updateProject(id, name, value);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Projects</h2>
      
      {projects.map((project) => (
        <div key={project.id} className="border p-4 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Project Name</label>
              <input
                type="text"
                name="name"
                value={project.name}
                onChange={(e) => handleChange(project.id, e)}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Date</label>
              <input
                type="text"
                name="date"
                value={project.date}
                onChange={(e) => handleChange(project.id, e)}
                className="w-full p-2 border rounded"
                placeholder="Fall 2023"
              />
            </div>
          </div>

          <div className="mt-3">
            <label className="block text-sm font-medium">Technologies Used</label>
            <input
              type="text"
              name="technologies"
              value={project.technologies}
              onChange={(e) => handleChange(project.id, e)}
              className="w-full p-2 border rounded"
              placeholder="React, Node.js, MongoDB"
            />
          </div>

          <div className="mt-3">
            <label className="block text-sm font-medium">Description</label>
            <textarea
              name="description"
              value={project.description}
              onChange={(e) => handleChange(project.id, e)}
              className="w-full p-2 border rounded"
              rows={3}
              placeholder="Describe your project (use bullet points)"
            />
          </div>

          <button
            onClick={() => handleRemoveProject(project.id)}
            className="mt-2 text-red-500 text-sm"
          >
            Remove Project
          </button>
        </div>
      ))}

      <button
        onClick={handleAddProject}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        + Add Project
      </button>
      <div className="flex justify-between">
        <button onClick={prevStep} className="px-4 py-2 rounded-lg border">Back</button>
        <span className="text-sm text-gray-500 self-center">All set! Use the Preview to export PDF.</span>
      </div>
    </div>
  );
}