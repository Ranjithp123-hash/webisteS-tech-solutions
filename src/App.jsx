// =======================
// PREMIUM INSTITUTE UI (MATCHING REFERENCE DESIGN)
// =======================

import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";

import LOGO from "./assets/logoWebsite.png";
// Better matching images (clean + professional)
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400",
  courses:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200",
  interview: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200",
  attendance:
    "https://images.unsplash.com/photo-1600267204091-5c1ab8b6a4c2?w=1200&auto=format&fit=crop",
};

// ================= NAVBAR =================
function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav 
      className="shadow-md sticky top-0 z-50 h-12 md:h-14 flex items-center relative"
    >
      {/* Background with diagonal split */}
      <div className="absolute inset-0 w-full h-full" style={{ background: 'linear-gradient(135deg, white 25%, #0a192f 25%)' }}></div>

      <div className="max-w-7xl mx-auto px-4 w-full flex items-center relative z-10 h-full">
        
        {/* LOGO - Increased size with symmetrical overflow */}
        <div className="flex items-center h-full">
          <img 
            src={LOGO} 
            className="h-16 md:h-20 w-auto object-contain" 
            alt="S-Tech Solutions Logo" 
          />
        </div>

        {/* Links centered horizontally */}
        <div className="hidden md:flex flex-1 justify-center gap-8 text-sm font-medium text-white">
          <Link to="/" className="hover:text-blue-300 transition">Home</Link>
          <Link to="/services" className="hover:text-blue-300 transition">Services</Link>
          <Link to="/interview" className="hover:text-blue-300 transition">Interview Preparation</Link>
          <Link to="/attendance" className="hover:text-blue-300 transition">Attendance Portal</Link>
          <Link to="/about" className="hover:text-blue-300 transition">About</Link>
        </div>

        {/* Mobile menu button pushed to the right */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white ml-auto">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          <Link to="/">Home</Link>
          <br />
          <Link to="/services">Services</Link>
          <br />
          <Link to="/interview">Interview</Link>
          <br />
          <Link to="/attendance">Attendance</Link>
          <br />
          <Link to="/about">About</Link>
        </div>
      )}
    </nav>
  );
}

// ================= HOME =================
function Home() {
  return (
    <div className="space-y-16">
      {/* HERO */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Learn. Innovate.
            <br />
            <span className="text-blue-700">Succeed.</span>
          </h1>
          <p className="text-gray-600 mb-6">
            Advance your skills with industry-oriented courses, certifications,
            and interview preparation.
          </p>
          <div className="flex gap-4">
            <button className="bg-blue-700 text-white px-6 py-2 rounded-xl">
              Explore Courses
            </button>
            <button className="border px-6 py-2 rounded-xl">Learn More</button>
          </div>
        </div>
        <img
          src={IMAGES.hero}
          className="rounded-2xl h-[350px] w-full object-cover shadow"
        />
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-4 gap-6">
        {[
          "Expert Instructors",
          "Hands-on Learning",
          "Certification",
          "Industry Projects",
        ].map((item, i) => (
          <div key={i} className="bg-white p-5 rounded-xl shadow text-center">
            <h4 className="font-semibold">{item}</h4>
          </div>
        ))}
      </section>

      {/* COURSES */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Courses & Certifications</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            "Full Stack Web Development",
            "Data Science & ML",
            "Cloud Computing",
            "Cyber Security",
          ].map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow overflow-hidden"
            >
              <img src={IMAGES.courses} className="h-32 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{c}</h3>
                <p className="text-sm text-gray-500">Professional training</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="grid md:grid-cols-4 gap-6 bg-blue-700 text-white p-6 rounded-xl">
        {[
          "50+ Courses",
          "10+ Certifications",
          "Expert Trainers",
          "100% Practical",
        ].map((s, i) => (
          <div key={i} className="text-center font-semibold">
            {s}
          </div>
        ))}
      </section>

      {/* INTERVIEW + ATTENDANCE */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold mb-3">Interview Ready</h3>
          <ul className="text-sm text-gray-600 list-disc ml-5">
            <li>Resume Building</li>
            <li>Mock Interviews</li>
            <li>Communication Skills</li>
          </ul>
          <img
            src={IMAGES.interview}
            className="mt-4 rounded-lg h-40 w-full object-cover"
          />
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-bold mb-3">Attendance Portal</h3>
          <img
            src={IMAGES.attendance}
            className="rounded-lg h-40 w-full object-cover mb-4"
          />
          <button className="bg-blue-700 text-white px-4 py-2 rounded">
            Mark Attendance
          </button>
        </div>
      </section>
    </div>
  );
}

// ================= SERVICES PAGE =================
function Services() {
  const foundation = [
    "HTML",
    "CSS",
    "JavaScript",
    "Git & GitHub",
    "Responsive Design",
  ];

  const courses = [
    {
      title: "Java Full Stack",
      color: "bg-blue-600",
      steps: [
        {
          title: "Core Java & OOP",
          desc: "Strong programming fundamentals and object-oriented design",
        },
        {
          title: "DSA",
          desc: "Problem solving and logical thinking for interviews",
        },
        { title: "Spring Boot APIs", desc: "Build scalable backend REST APIs" },
        {
          title: "PostgreSQL",
          desc: "Database design, queries, and optimization",
        },
        {
          title: "React Frontend",
          desc: "Modern UI development with components",
        },
        { title: "Projects & Deployment", desc: "Real-world apps and hosting" },
      ],
    },
    {
      title: "Python Full Stack",
      color: "bg-green-600",
      steps: [
        {
          title: "Python Basics",
          desc: "Syntax, logic building, and core concepts",
        },
        { title: "DSA", desc: "Problem solving for coding interviews" },
        { title: "Django / FastAPI", desc: "Backend frameworks for real apps" },
        { title: "PostgreSQL", desc: "Database integration and queries" },
        { title: "React Frontend", desc: "Interactive UI development" },
        { title: "Live Projects", desc: "Hands-on project experience" },
      ],
    },
    {
      title: "MEAN Stack",
      color: "bg-orange-500",
      steps: [
        { title: "MongoDB", desc: "NoSQL database fundamentals" },
        { title: "Express.js", desc: "Backend APIs with Node" },
        { title: "Angular", desc: "Frontend framework" },
        { title: "Node.js", desc: "Server-side development" },
        { title: "REST APIs", desc: "API design & integration" },
        { title: "Deployment", desc: "Production-ready apps" },
      ],
    },
    {
      title: "MERN Stack",
      color: "bg-purple-600",
      steps: [
        { title: "MongoDB", desc: "Database & schema design" },
        { title: "Express.js", desc: "API development" },
        { title: "React.js", desc: "Frontend UI building" },
        { title: "Node.js", desc: "Backend logic" },
        { title: "Auth & Security", desc: "JWT, sessions, security" },
        { title: "Capstone Project", desc: "End-to-end application" },
      ],
    },
  ];

  return (
    <div className="space-y-16">
      <h1 className="text-3xl md:text-4xl font-bold text-blue-700">
        Courses & Learning Paths
      </h1>

      {/* FOUNDATION */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-4">Foundation (Start Here)</h2>
        <div className="flex flex-wrap gap-3">
          {foundation.map((item, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-gray-100 rounded-full text-sm border hover:bg-blue-50 transition"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* COURSES */}
      <div className="grid lg:grid-cols-2 gap-10">
        {courses.map((course, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border"
          >
            <div className={`${course.color} text-white p-6`}>
              <h2 className="text-xl font-bold">{course.title}</h2>
              <p className="text-sm opacity-90">
                Career-focused structured roadmap
              </p>
            </div>

            <div className="p-6 grid sm:grid-cols-2 gap-4">
              {course.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex gap-3 items-start bg-gray-50 p-4 rounded-xl hover:shadow transition"
                >
                  <div className="min-w-[32px] h-8 w-8 flex items-center justify-center rounded-full bg-blue-600 text-white text-sm font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-800">
                      {step.title}
                    </h4>
                    <p className="text-xs text-gray-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-blue-700 text-white p-8 rounded-2xl text-center">
        <h3 className="text-xl font-semibold mb-2">
          Start Your Career Journey
        </h3>
        <p className="text-sm mb-4">
          Learn step-by-step from basics to advanced with real projects
        </p>
        <button className="bg-white text-blue-700 px-6 py-2 rounded-xl font-medium">
          Enroll Now
        </button>
      </div>
    </div>
  );
}

// ================= INTERVIEW PAGE =================
function Interview() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold text-blue-700 mb-3">
          Interview Preparation
        </h1>
        <p className="text-gray-600 max-w-3xl">
          Our structured interview preparation program is designed to help
          candidates build strong technical knowledge, improve communication
          skills, and confidently face real-world interviews.
        </p>
      </div>

      {/* Core Skills */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-3 text-blue-700">
            Core Skills Covered
          </h2>
          <ul className="list-disc ml-5 text-gray-700 space-y-2">
            <li>Technical Interview Preparation (DSA, Core Concepts)</li>
            <li>Resume Building & LinkedIn Optimization</li>
            <li>Mock Interviews with Real-Time Feedback</li>
            <li>Communication & HR Interview Skills</li>
          </ul>
        </div>

        <img
          src={IMAGES.interview}
          className="rounded-xl h-64 w-full object-cover"
        />
      </div>

      {/* Process */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Our Preparation Process</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            "Concept Learning",
            "Practice & Assignments",
            "Mock Interviews",
            "Final Evaluation",
          ].map((step, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow text-center">
              <p className="font-medium text-gray-700">{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tracks */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Preparation Tracks</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Frontend / React",
              desc: "HTML, CSS, JavaScript, React, Projects",
            },
            {
              title: "Backend / Node & Java",
              desc: "APIs, Databases, System Design Basics",
            },
            {
              title: "Full Stack",
              desc: "End-to-end project development & deployment",
            },
          ].map((track, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg">{track.title}</h3>
              <p className="text-gray-500 text-sm mt-2">{track.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div className="grid md:grid-cols-4 gap-6 bg-blue-700 text-white p-6 rounded-xl">
        {[
          "Real Interview Experience",
          "Expert Mentorship",
          "Practical Learning",
          "Confidence Building",
        ].map((b, i) => (
          <div key={i} className="text-center font-semibold">
            {b}
          </div>
        ))}
      </div>

      {/* Closing */}
      <div>
        <p className="text-gray-600 max-w-3xl">
          With S-Tech Solutions, you don’t just prepare for interviews — you
          build the skills and confidence needed to succeed in real-world
          technical roles.
        </p>
      </div>
    </div>
  );
}

// ================= ATTENDANCE PAGE =================
function Attendance() {
  return (
    <div className="space-y-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-blue-700">Attendance Portal</h1>

      <img
        src={IMAGES.attendance}
        onError={(e) =>
          (e.currentTarget.src =
            "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200&auto=format&fit=crop")
        }
        className="rounded-xl h-60 w-full max-w-xl object-cover shadow-lg"
        alt="ID card access attendance system"
      />

      <div className="bg-white p-6 rounded-xl shadow w-full max-w-md">
        <input
          className="w-full p-3 border mb-3 rounded"
          placeholder="Student ID"
        />
        <input type="date" className="w-full p-3 border mb-3 rounded" />
        <select className="w-full p-3 border mb-3 rounded">
          <option>Select Course</option>
          <option>Python</option>
          <option>Java</option>
          <option>MERN</option>
        </select>
        <button className="bg-blue-700 text-white w-full py-2 rounded">
          Submit
        </button>
      </div>
    </div>
  );
}

// ================= ABOUT PAGE =================
function About() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-blue-700 mb-3">
          About S-Tech Solutions
        </h1>
        <p className="text-gray-600 leading-relaxed">
          S-Tech Solutions is a modern training institute focused on delivering
          industry-relevant skills through structured courses, hands-on
          projects, and guided interview preparation. Our goal is to bridge the
          gap between academic learning and real-world job requirements.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-2 text-blue-700">
            Our Mission
          </h2>
          <p className="text-gray-600 text-sm">
            To empower students with practical knowledge, real-time project
            experience, and confidence to succeed in technical careers.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-2 text-blue-700">
            Our Vision
          </h2>
          <p className="text-gray-600 text-sm">
            To become a trusted learning platform that transforms beginners into
            skilled professionals through quality education and mentorship.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Industry-Oriented Curriculum",
            "Hands-on Live Projects",
            "Experienced Mentors",
            "Flexible Learning",
            "Certification Programs",
            "Interview Preparation Support",
          ].map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow text-center">
              <p className="text-gray-700 text-sm font-medium">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 bg-blue-700 text-white p-6 rounded-xl">
        {[
          "50+ Courses",
          "10+ Certifications",
          "500+ Learners",
          "100% Practical Training",
        ].map((s, i) => (
          <div key={i} className="text-center font-semibold">
            {s}
          </div>
        ))}
      </div>

      {/* Closing */}
      <div>
        <p className="text-gray-600">
          At S-Tech Solutions, we focus on continuous learning, innovation, and
          skill development to help students grow in the fast-changing
          technology landscape.
        </p>
      </div>
    </div>
  );
}

// ================= FOOTER =================
function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-6">
        <div>
          <h2 className="font-bold">S-Tech Solutions</h2>
          <p className="text-gray-400 text-sm">Learn | Innovate | Succeed</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <p className="text-sm text-gray-400">Home | Services</p>
        </div>
        <div>
          <h3>Courses</h3>
          <p className="text-sm text-gray-400">Full Stack, Cloud</p>
        </div>
        <div>
          <h3>Contact</h3>
          <p className="text-sm text-gray-400">info@stech.com</p>
        </div>
      </div>
      <div className="text-center text-gray-500 pb-4">© 2026 S-Tech</div>
    </footer>
  );
}

// ================= APP =================
export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />

        <main className="flex-grow max-w-7xl mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
