export default function Template4({ data }) {
  const { personal, employment, education, skills, summary, projects } = data;
  const F = (v, f) => (v && String(v).trim() ? v : f);

  return (
    <div className="font-sans text-gray-900 max-w-[700px] mx-auto bg-white" style={{ fontSize: '10px', lineHeight: '1.1' }}>
      {/* Minimalist Header */}
      <div className="mb-1.5">
        <h1 className="text-sm font-light text-gray-900 mb-0">{F(personal.fullName, "Your Name")}</h1>
        <p className="text-[10px] text-gray-600 mb-0.5">{F(personal.title, "Professional Title")}</p>
        <div className="text-[9px] text-gray-500 space-y-0">
          <p>{F(personal.email, "email@example.com")}</p>
          <p>{F(personal.phone, "0000000000")}</p>
          <p>{F(personal.address, "City, Country")}</p>
          {personal.linkedin && <p>{F(personal.linkedin, "linkedin.com/in/username")}</p>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <Section title="Summary">
          <p className="text-[9px] leading-tight text-gray-700">{F(summary, "Concise professional summary focusing on key achievements and expertise.")}</p>
        </Section>
      )}

      {/* Experience */}
      <Section title="Experience">
        {employment.map((job, i) => (
          <div key={job.id || i} className="mb-0.5">
            <div className="flex justify-between items-start mb-0">
              <h3 className="font-medium text-[9px]">{F(job.role, "Role")}</h3>
              <span className="text-[9px] text-gray-500">{F(job.startDate, "Start")} - {F(job.endDate, "Present")}</span>
            </div>
            <p className="text-[9px] text-gray-600 mb-0">{F(job.company, "Company")}, {F(job.location, "Location")}</p>
            <ul className="text-[9px] leading-tight text-gray-700 list-disc pl-2 space-y-0.5">
              {job.description && job.description.split('\n').map((point, idx) => (
                point.trim() && <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      {/* Education */}
      <Section title="Education">
        {education.map((ed, i) => (
          <div key={ed.id || i} className="mb-0.5">
            <div className="flex justify-between items-start mb-0">
              <h3 className="font-medium text-[9px]">{F(ed.degree, "Degree")}</h3>
              <span className="text-[9px] text-gray-500">{F(ed.startDate, "Start")} - {F(ed.endDate, "End")}</span>
            </div>
            <p className="text-[9px] text-gray-600">{F(ed.school, "Institution")}, {F(ed.location, "Location")}</p>
          </div>
        ))}
      </Section>

      {/* Projects */}
      {projects?.length > 0 && (
        <Section title="Projects">
          {projects.map((proj, i) => (
            <div key={proj.id || i} className="mb-0.5">
              <div className="flex justify-between items-start mb-0">
                <h3 className="font-medium text-[9px]">{F(proj.name, "Project")}</h3>
                <span className="text-[9px] text-gray-500">{F(proj.date, "Date")}</span>
              </div>
              <p className="text-[9px] text-gray-600 mb-0">{F(proj.technologies, "Technologies")}</p>
              <ul className="text-[9px] leading-tight text-gray-700 list-disc pl-2 space-y-0.5">
                {proj.description && proj.description.split('\n').map((point, idx) => (
                  point.trim() && <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      )}

      {/* Skills */}
      <Section title="Skills">
        <div className="flex flex-wrap gap-x-0.5">
          {(skills.length ? skills : ["JavaScript", "React", "Node.js", "Python", "SQL", "Git"]).map((s, i) => (
            <span key={i} className="text-[9px] text-gray-700">{i > 0 ? ' • ' : ''}{s}</span>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children, className = "" }) {
  return (
    <section className={`mb-1.5 ${className}`}>
      <h2 className="text-[9.5px] font-medium text-gray-900 mb-0.5 border-b border-gray-200 pb-0.5">{title}</h2>
      {children}
    </section>
  );
}