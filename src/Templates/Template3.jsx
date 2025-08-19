export default function Template3({ data }) {
  const { personal, employment, education, skills, summary, projects } = data;
  const F = (v, f) => (v && String(v).trim() ? v : f);

  return (
    <div className="font-sans text-gray-900 max-w-[700px] mx-auto bg-white" style={{ fontSize: '10px', lineHeight: '1.1' }}>
      {/* Creative Header with Visual Elements */}
      <div className="relative mb-1.5">
        <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white p-1 rounded">
          <h1 className="text-sm font-bold mb-0">{F(personal.fullName, "Your Name")}</h1>
          <p className="text-[10px] opacity-90 mb-0">{F(personal.title, "Creative Professional")}</p>
          <div className="text-[9px] opacity-80">
            <div className="flex items-center">
              {F(personal.address, "City, Country")}
            </div>
            <p>{F(personal.email, "email@example.com")} • {F(personal.phone, "0000000000")}</p>
            {personal.linkedin && (
              <div className="flex items-center">
                {F(personal.linkedin, "linkedin.com/in/username")}
              </div>
            )}
          </div>
        </div>
        <div className="absolute -bottom-0.5 left-1 w-1 h-1 bg-purple-500 rounded-full"></div>
        <div className="absolute -bottom-0.5 left-2 w-1 h-1 bg-pink-500 rounded-full"></div>
        <div className="absolute -bottom-0.5 left-3 w-1 h-1 bg-red-500 rounded-full"></div>
      </div>

      {/* Summary */}
      <H title="Summary" />
      <p className="text-[9px] leading-tight italic text-gray-700 mb-1">
        {F(summary, "Passionate creative professional with a unique perspective on design and innovation.")}
      </p>

      {/* Experience */}
      <H title="Experience" />
      {employment.map((job, i) => (
        <div key={job.id || i} className="mb-0.5 relative pl-1.5">
          <div className="absolute left-0 top-1 w-1 h-1 bg-purple-500 rounded-full"></div>
          <div className="flex justify-between mb-0">
            <div className="font-medium text-[9px]">{F(job.role, "Creative Role")} @ {F(job.company, "Studio")}</div>
            <div className="text-[9px] text-gray-500">{F(job.startDate, "Start")} - {F(job.endDate, "Present")}</div>
          </div>
          <div className="text-[9px] text-purple-600 mb-0">{F(job.location, "Location")}</div>
          <ul className="text-[9px] leading-tight text-gray-700 list-disc pl-2 space-y-0.5">
            {job.description && job.description.split('\n').map((point, idx) => (
              point.trim() && <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      ))}

      {/* Education */}
      <H title="Education" />
      {education.map((ed, i) => (
        <div key={ed.id || i} className="mb-0.5 relative pl-1.5">
          <div className="absolute left-0 top-1 w-1 h-1 bg-pink-500 rounded-full"></div>
          <div className="flex justify-between mb-0">
            <div className="font-medium text-[9px]">{F(ed.degree, "Creative Degree")} - {F(ed.school, "Art School")}</div>
            <div className="text-[9px] text-gray-500">{F(ed.startDate, "Start")} - {F(ed.endDate, "End")}</div>
          </div>
          <div className="text-[9px] text-pink-600">
            {F(ed.location, "Location")} {ed.grade ? `• Grade: ${ed.grade}` : ""}
          </div>
        </div>
      ))}

      {/* Projects */}
      {projects?.length > 0 && (
        <>
          <H title="Projects" />
          {projects.map((proj, i) => (
            <div key={proj.id || i} className="mb-0.5 relative pl-1.5">
              <div className="absolute left-0 top-1 w-1 h-1 bg-red-500 rounded-full"></div>
              <div className="flex justify-between mb-0">
                <div className="font-medium text-[9px]">{F(proj.name, "Project")}</div>
                <div className="text-[9px] text-gray-500">{F(proj.date, "Date")}</div>
              </div>
              <div className="text-[9px] text-red-600 mb-0">{F(proj.technologies, "Tools")}</div>
              <ul className="text-[9px] leading-tight text-gray-700 list-disc pl-2 space-y-0.5">
                {proj.description && proj.description.split('\n').map((point, idx) => (
                  point.trim() && <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </>
      )}

      {/* Skills */}
      <H title="Skills" />
      <div className="flex flex-wrap gap-0.5 mb-1">
        {(skills.length ? skills : ["Design", "Illustration", "Animation", "Photography", "UI/UX"]).map((s, i) => (
          <span key={i} className="px-0.5 py-0 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 rounded-full text-[9px] border border-purple-200">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function H({ title }) {
  return (
    <h2 className="mt-1 mb-1 text-[9.5px] uppercase tracking-widest text-gray-500 font-bold relative">
      {title}
      <div className="absolute -bottom-0.5 left-0 w-3 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500"></div>
    </h2>
  );
}