import { useRef, useState } from "react";
import { useResume } from "../Context/ResumeContext";
import ProgressBar from "../Components/ProgressBar";
import html2pdf from 'html2pdf.js';

import StepPersonal from "./steps/StepPersonal";
import StepEmployment from "./steps/StepEmployment";
import StepEducation from "./steps/StepEducation";
import StepSkills from "./steps/StepSkills";
import StepProjects from "./steps/StepProjects";
import StepSummary from "./steps/StepSummary";

import Preview from "./Preview";

export function Builder() {
  const { currentStep, goToStep, TOTAL_STEPS, activeTemplate, setActiveTemplate } = useResume();
  const printRef = useRef(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const cycleTemplate = () => setActiveTemplate((i) => (i + 1) % 4);

  const handlePrint = async () => {
    if (!printRef.current) return;
    
    setIsGeneratingPDF(true);
    
    // Define the options for the PDF generation.
    const pdfOptions = {
      margin: 10,
      filename: 'resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      // Increase the scale for a higher-resolution canvas capture.
      html2canvas: { 
        scale: 6, 
        useCORS: true, 
        logging: false ,
         letterRendering: true 
      },
      // Use standard A4 page format.
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // Use the html2pdf library to generate and save the PDF.
      // It will handle the canvas creation and PDF generation automatically.
      await html2pdf().set(pdfOptions).from(printRef.current).save();
    } catch (error) {
      console.error("Failed to generate PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const Steps = [StepPersonal, StepSummary, StepEmployment, StepEducation, StepSkills, StepProjects];
  const ActiveStep = Steps[currentStep - 1];

  return (
    <div className="px-4 md:px-8 lg:px-12 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Wizard */}
        <div className="lg:col-span-2">
          <div className="sticky top-0 z-10 bg-white pb-4">
            <ProgressBar />
            {/* Quick step jump for convenience */}
            <div className="flex flex-wrap gap-2 mt-3 text-sm">
              {[...Array(TOTAL_STEPS)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToStep(i + 1)}
                  className={`px-2.5 py-1.5 rounded border ${
                    currentStep === i + 1 ? "bg-indigo-600 text-white border-indigo-600" : ""
                  }`}
                >
                  Step {i + 1}
                </button>
              ))}
              <div className="ml-auto flex gap-2">
                <button
                  onClick={cycleTemplate}
                  className="px-3 py-1.5 rounded border hover:bg-gray-50"
                  title="Cycle through templates"
                >
                  Change Template
                </button>
                <button
                  onClick={handlePrint}
                  disabled={isGeneratingPDF}
                  className={`px-3 py-1.5 rounded ${
                    isGeneratingPDF 
                      ? "bg-gray-400 cursor-not-allowed" 
                      : "bg-emerald-600 hover:bg-emerald-700"
                  } text-white`}
                >
                  {isGeneratingPDF ? "Generating..." : "Download PDF"}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border p-4 bg-white">
            <ActiveStep />
          </div>
        </div>

        {/* Right: Preview */}
        <div className="lg:col-span-1">
          <div ref={printRef}>
            <Preview />
          </div>
        </div>
      </div>
    </div>
  );
}
