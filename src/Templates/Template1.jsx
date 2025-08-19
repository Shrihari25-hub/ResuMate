export default function Template1({ data }) {
  const { personal, education, skills, summary, projects, employment } = data;
  const F = (v, f) => (v && String(v).trim() ? v : f);

  return (
    <div className="font-serif text-gray-900 max-w-[700px] mx-auto bg-white" style={{ fontSize: '10px', lineHeight: '1.1' }}>
      {/* Classic Header */}
      <div className="text-center border-b border-gray-700 pb-0.5 mb-1">
        <h1 className="text-sm font-bold uppercase tracking-wide mb-0">{F(personal.fullName, "Your Name")}</h1>
        <p className="text-[10px] text-gray-700 mb-0">
          {F(personal.title, "Job Title")}
        </p>
        <div className="text-[9px] text-gray-600">
          <p className="mb-0">{F(personal.email, "email@example.com")} | {F(personal.phone, "0000000000")}</p>
          <p className="mb-0">{F(personal.address, "City, Country")}</p>
          {personal.linkedin && <p className="mb-0">{F(personal.linkedin, "linkedin.com/in/username")}</p>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <Section title="Summary">
          <p className="text-[9px] leading-tight italic mb-0">{F(summary, "Write a short, compelling summary about your skills, projects, and enthusiasm for the role.")}</p>
        </Section>
      )}

      {/* Education - Prioritized for Students */}
      <Section title="Education">
        {education.map((ed, i) => (
          <div key={ed.id || i} className="mb-0.5">
            <div className="flex justify-between items-start mb-0">
              <h3 className="font-semibold text-[9px]">{F(ed.degree, "Degree")} - {F(ed.school, "School / University")}</h3>
              <span className="text-[9px] text-gray-500">{F(ed.startDate, "Start")} - {F(ed.endDate, "End")}</span>
            </div>
            <div className="text-[9px] text-gray-600">
              {F(ed.location, "Location")} {ed.grade ? `| CGPA: ${ed.grade}` : ""}
            </div>
          </div>
        ))}
      </Section>

      {/* Projects - Important for Students */}
      {projects?.length > 0 && (
        <Section title="Projects">
          {projects.map((proj, i) => (
            <div key={proj.id || i} className="mb-0.5">
              <div className="flex justify-between items-start mb-0">
                <h3 className="font-semibold text-[9px]">{F(proj.name, "Project Name")}</h3>
                <span className="text-[9px] text-gray-500">{F(proj.date, "Date")}</span>
              </div>
              <p className="text-[9px] italic text-gray-600 mb-0">Technologies: {F(proj.technologies, "Technologies Used")}</p>
              <ul className="text-[9px] leading-tight text-gray-700 list-disc pl-2 space-y-0.5">
                {proj.description && proj.description.split('\n').map((point, idx) => (
                  point.trim() && <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      )}

      {/* Experience */}
      {employment?.length > 0 && (
        <Section title="Experience">
          {employment.map((job, i) => (
            <div key={job.id || i} className="mb-0.5">
              <div className="flex justify-between items-start mb-0">
                <h3 className="font-semibold text-[9px]">{F(job.role, "Role")} - {F(job.company, "Company")}</h3>
                <span className="text-[9px] text-gray-500">{F(job.startDate, "Start")} - {F(job.endDate, "Present")}</span>
              </div>
              <div className="text-[9px] text-gray-600 mb-0">
                {F(job.location, "Location")}
              </div>
              <ul className="text-[9px] leading-tight text-gray-700 list-disc pl-2 space-y-0.5">
                {job.description && job.description.split('\n').map((point, idx) => (
                  point.trim() && <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      )}

      {/* Skills */}
      <Section title="Skills">
        <div className="grid grid-cols-4 gap-0">
          {(skills.length ? skills : ["HTML", "JavaScript", "React",  "Java", "SQL", "Git"]).map((s, i) => (
            <div key={i} className="flex items-center">
              <span className="w-1 h-1 bg-gray-800 rounded-full mr-1"></span>
              <span className="text-[9px]">{s}</span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-1.5">
      <h2 className="text-[9.5px] font-bold uppercase tracking-wide border-b border-gray-400 pb-2 mb-1 pt-1">{title}</h2>
      <div className="space-y-0.5">{children}</div>
    </section>
  );
}
