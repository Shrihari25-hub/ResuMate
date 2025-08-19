import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ResumeProvider } from "./Context/ResumeContext";
import Navbar from "./Components/Navbar";
import { Builder } from "./Builder/Builder";
import { Home } from "./Pages/Home";   // already in your project
import { Help } from "./Pages/Help";   // already in your project

export default function App() {
  return (
    <ResumeProvider>
      <BrowserRouter>
        <Navbar />
        <main className="min-h-screen bg-gray-50 text-gray-900">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/help" element={<Help />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-500">
  © {new Date().getFullYear()} ResuMate · Made with{" "}
  <span className="text-red-500">❤️</span> by Shrihari
</footer>
    </ResumeProvider>
  );
}
