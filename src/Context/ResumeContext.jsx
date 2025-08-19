import { createContext, useContext, useMemo, useState } from "react";

const ResumeContext = createContext(null);

const emptyEmployment = () => ({
  id: crypto.randomUUID(),
  company: "",
  role: "",
  startDate: "",
  endDate: "",
  location: "",
  description: "",
});

const emptyEducation = () => ({
  id: crypto.randomUUID(),
  school: "",
  degree: "",
  startDate: "",
  endDate: "",
  location: "",
  grade: "",
});

const emptyProject = () => ({
  id: crypto.randomUUID(),
  name: "",
  technologies: "",
  date: "",
  description: "",
});

const initialData = {
  personal: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    website: "",
  },
  employment: [emptyEmployment()],
  education: [emptyEducation()],
  skills: [],
  summary: "",
  projects: [emptyProject()],
};

const TOTAL_STEPS = 6; // Still 6 steps, but order changed in the UI

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(initialData);
  const [currentStep, setCurrentStep] = useState(1);
  const [activeTemplate, setActiveTemplate] = useState(0);

  // --------- Personal
  const updatePersonal = (field, value) => {
    setResumeData((d) => ({ ...d, personal: { ...d.personal, [field]: value } }));
  };

  // --------- Employment
  const addEmployment = () =>
    setResumeData((d) => ({ ...d, employment: [...d.employment, emptyEmployment()] }));

  const updateEmployment = (id, field, value) =>
    setResumeData((d) => ({
      ...d,
      employment: d.employment.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));

  const removeEmployment = (id) =>
    setResumeData((d) => ({
      ...d,
      employment: d.employment.length > 1 ? d.employment.filter((e) => e.id !== id) : d.employment,
    }));

  // --------- Education
  const addEducation = () =>
    setResumeData((d) => ({ ...d, education: [...d.education, emptyEducation()] }));

  const updateEducation = (id, field, value) =>
    setResumeData((d) => ({
      ...d,
      education: d.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));

  const removeEducation = (id) =>
    setResumeData((d) => ({
      ...d,
      education: d.education.length > 1 ? d.education.filter((e) => e.id !== id) : d.education,
    }));

  // --------- Skills
  const addSkill = (skill) =>
    setResumeData((d) => {
      if (!skill?.trim()) return d;
      return { ...d, skills: [...d.skills, skill.trim()] };
    });

  const removeSkill = (index) =>
    setResumeData((d) => ({
      ...d,
      skills: d.skills.filter((_, i) => i !== index),
    }));

  // --------- Projects
  const addProject = () =>
    setResumeData((d) => ({ ...d, projects: [...d.projects, emptyProject()] }));

  const updateProject = (id, field, value) =>
    setResumeData((d) => ({
      ...d,
      projects: d.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));

  const removeProject = (id) =>
    setResumeData((d) => ({
      ...d,
      projects: d.projects.length > 1 ? d.projects.filter((p) => p.id !== id) : d.projects,
    }));

  // --------- Summary
  const setSummary = (text) =>
    setResumeData((d) => ({
      ...d,
      summary: text,
    }));

  // --------- Wizard navigation
  const nextStep = () => setCurrentStep((s) => Math.min(TOTAL_STEPS, s + 1));
  const prevStep = () => setCurrentStep((s) => Math.max(1, s - 1));
  const goToStep = (s) => setCurrentStep(() => Math.min(Math.max(1, s), TOTAL_STEPS));

  const progress = useMemo(() => Math.round((currentStep / TOTAL_STEPS) * 100), [currentStep]);

  const value = {
    resumeData,
    setResumeData,
    updatePersonal,
    addEmployment,
    updateEmployment,
    removeEmployment,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    setSummary,
    currentStep,
    nextStep,
    prevStep,
    goToStep,
    progress,
    activeTemplate,
    setActiveTemplate,
    TOTAL_STEPS,
  };

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export const useResume = () => {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within ResumeProvider");
  return ctx;
};