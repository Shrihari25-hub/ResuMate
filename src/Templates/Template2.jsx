export default function Template2({ data }) {
  const { personal, employment, education, skills, summary, certifications, projects } = data;
  const F = (v, f) => (v && String(v).trim() ? v : f);

  return (
    <div className="font-sans text-gray-900 max-w-[700px] mx-auto bg-white" style={{ fontSize: '10px', lineHeight: '1.1' }}>
      {/* Modern Professional Header */}
      <div className="border-l-4 border-blue-600 pl-2 mb-1.5">
        <h1 className="text-sm font-bold text-gray-800 mb-0">{F(personal.fullName, "Your Name")}</h1>
        <p className="text-[10px] text-blue-600 font-medium mb-0">
          {F(personal.title, "Job Title")}
        </p>
        <div className="text-[9px] text-gray-600 space-y-0">
          <div className="flex items-center">
            <svg className="w-1.5 h-1.5 mr-0.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            </svg>
            {F(personal.email, "email@example.com")}
          </div>
          <div className="flex items-center">
            <svg className="w-1.5 h-1.5 mr-0.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            {F(personal.phone, "(123) 456-7890")}
          </div>
          <div className="flex items-center">
            <svg className="w-1.5 h-1.5 mr-0.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {F(personal.address, "City, Country")}
          </div>
          {personal.linkedin && (
            <div className="flex items-center">
              <svg className="w-1.5 h-1.5 mr-0.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59z" clipRule="evenodd" />
              </svg>
              {F(personal.linkedin, "linkedin.com/in/username")}
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      <Section title="Summary">
        <p className="text-[9px] leading-tight text-gray-700">
          {F(summary, "Results-driven professional with proven track record in [your field]")}
        </p>
      </Section>

      {/* Skills */}
      <Section title="Skills">
        <div className="grid grid-cols-4 gap-0">
          {(skills.length ? skills : ["Strategic Planning", "Team Leadership", "Data Analysis", "Communication", "Problem Solving"]).map((s, i) => (
            <div key={i} className="flex items-center">
              <span className="w-1 h-1 bg-blue-600 rounded-full mr-1"></span>
              <span className="text-[9px]">{s}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section title="Experience">
        {employment.map((job, i) => (
          <div key={job.id || i} className="mb-0.5">
            <div className="flex justify-between items-start mb-0">
              <h3 className="font-semibold text-[9px] text-gray-800">
                {F(job.role, "Role / Title")} | {F(job.company, "Company")}
              </h3>
              <span className="text-[9px] text-gray-500">
                {F(job.startDate, "MM/YYYY")} - {F(job.endDate, "Present")}
              </span>
            </div>
            <div className="text-[9px] text-blue-600 font-medium mb-0">
              {F(job.location, "City, Country")}
            </div>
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
              <h3 className="font-semibold text-[9px] text-gray-800">
                {F(ed.degree, "Degree ")}, {F(ed.school, "Institution")}
              </h3>
              <span className="text-[9px] text-gray-500">
                {F(ed.startDate, "MM/YYYY")} - {F(ed.endDate, "MM/YYYY")}
              </span>
            </div>
            <div className="text-[9px] text-gray-600">
              {F(ed.location, "Location")} {ed.grade && `| GPA: ${ed.grade}`}
            </div>
          </div>
        ))}
      </Section>

      {/* Projects */}
      {projects?.length > 0 && (
        <Section title="Projects">
          {projects.map((proj, i) => (
            <div key={proj.id || i} className="mb-0.5">
              <div className="flex justify-between items-start mb-0">
                <h3 className="font-semibold text-[9px] text-gray-800">
                  {F(proj.name, "Project Name")}
                </h3>
                <span className="text-[9px] text-gray-500">
                  {F(proj.date, "Date")}
                </span>
              </div>
              <div className="text-[9px] text-blue-600 mb-0">
                {F(proj.technologies, "Technologies Used")}
              </div>
              <ul className="text-[9px] leading-tight text-gray-700 list-disc pl-2 space-y-0.5">
                {proj.description && proj.description.split('\n').map((point, idx) => (
                  point.trim() && <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-1">
      <h2 className="text-[9px] font-bold text-gray-900 border-b-2 border-blue-600 pb-2 mb-1 pt-1">{title}</h2>
      <div className="space-y-0.5">{children}</div>
    </section>
  );
}