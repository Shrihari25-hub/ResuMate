import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";

function Home() {
  // Intersection observer for Features section
  const { ref: featuresRef, inView: featuresInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // Feature cards data
  const features = [
    {
      title: "No Login Required",
      description:
        "Start building your resume instantly—no account or signup needed.",
    },
    {
      title: "Modern Templates",
      description:
        "Choose from a variety of professional, clean, and easy-to-read designs.",
    },
    {
      title: "Easy to Use & Export",
      description:
        "Build your resume step-by-step and export it instantly as a polished PDF.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 lg:px-32 py-20 bg-white overflow-hidden">
        {/* Background shapes */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob"></div>
<div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>


        {/* Left Content */}
        <div className="text-center md:text-left max-w-lg transform -translate-y-6 translate-x-4 relative z-10">
          <motion.h1
            className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-gray-900"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Build Your <span className="text-blue-600">Resume</span> in Minutes
          </motion.h1>

          <motion.div
            className="text-lg text-gray-600 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <ReactTyped
              strings={[
                "Create professional resumes instantly.",
                "Choose from modern templates.",
                "Stand out in your job applications.",
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Link
              to="/builder"
              className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition"
            >
              Create Resume
            </Link>
          </motion.div>
        </div>

        {/* Right Section */}
        <div className="hidden md:block w-full md:w-1/2 h-[350px] bg-gray-200 rounded-xl relative z-10"></div>
      </section>

      {/* Features Section */}
      <motion.section
        ref={featuresRef}
        className="px-6 md:px-20 lg:px-32 py-16 bg-blue-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: featuresInView ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose <span className="text-blue-600">Us?</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Everything you need to create a job-winning resume in one place.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
              initial={{ opacity: 0, y: 50 }}
              animate={{
                opacity: featuresInView ? 1 : 0,
                y: featuresInView ? 0 : 50,
              }}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </>
  );
}

export { Home };
