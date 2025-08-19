import { forwardRef } from "react";
import { useResume } from "../Context/ResumeContext";
import Template1 from "../Templates/Template1";
import Template2 from "../Templates/Template2";
import Template3 from "../Templates/Template3";
import Template4 from "../Templates/Template4";

const templates = [Template1, Template2, Template3, Template4];

const Preview = forwardRef(function Preview(_, ref) {
  const { activeTemplate, resumeData } = useResume(); // Removed setActiveTemplate
  const Active = templates[activeTemplate];

  return (
    <div className="w-full">
      {/* Preview container */}
      <div
        className="mx-auto"
        style={{
          width: "100%",
          maxWidth: "600px",
        }}
      >
        {/* Visible page */}
        <div ref={ref} className="space-y-4">
          <div 
            className="bg-white border rounded-lg shadow-sm"
            style={{
              width: "210mm",
              height: "297mm",
              maxWidth: "100%",
              maxHeight: "600px",
              overflow: "hidden",
              margin: "0 auto",
              
            }}
          >
            <div className="p-6 h-full">
              <Active data={resumeData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Preview;