// =======================
// PREMIUM INSTITUTE UI (MATCHING REFERENCE DESIGN)
// =======================

import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import LOGO from "./assets/logoWebsite.png";
import ATTENDANCE_IMG from "./assets/attendance_portal.png";

// Better matching images (clean + professional)
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400",
  courses:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200",
  interview: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200",
  attendance: ATTENDANCE_IMG,
};

// ================= ICONS =================
const Icons = {
  LinkedIn: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  Instagram: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  Phone: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
};

// ================= ENROLL MODAL =================
function EnrollModal({ isOpen, onClose, initialCourse }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: initialCourse || "Full Stack Web Development",
    message: ""
  });
  const [status, setStatus] = useState({ type: "idle", studentId: null }); // idle, loading, success

  if (!isOpen) return null;

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus({ type: "loading", studentId: null });
    
    // 1. Email Format Validation (Regex)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,4}$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid professional email address.");
      setStatus({ type: "idle", studentId: null });
      return;
    }

    // 2. Uniqueness Check (Simulated Check)
    // In a real database like Supabase, you would do a GET call here.
    // For now, we use localStorage to prevent duplicate enrollment on this browser.
    const enrollments = JSON.parse(localStorage.getItem('stech_enrollments') || '[]');
    if (enrollments.includes(formData.email.toLowerCase())) {
      setError("This email is already enrolled! Please check your inbox.");
      setStatus({ type: "idle", studentId: null });
      return;
    }
    
    // Generate Unique Student ID
    const studentId = `ST-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 900 + 100)}`;
    const finalData = { ...formData, studentId };

    try {
      const response = await fetch("https://formspree.io/f/xlgzeyqr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(finalData)
      });
      
      if (response.ok) {
        // Mark as enrolled locally (email only)
        localStorage.setItem('stech_enrollments', JSON.stringify([...enrollments, formData.email.toLowerCase()]));
        
        setStatus({ type: "success", studentId });
      } else {
        setError("Submission failed. Please try again later.");
        setStatus({ type: "idle", studentId: null });
      }
    } catch (err) {
      setError("Network error. Please check your internet connection.");
      setStatus({ type: "idle", studentId: null });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden relative border border-white/20"
      >
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-800 transition-colors z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-8 text-white relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <h2 className="text-3xl font-bold mb-1">Start Your Journey</h2>
          <p className="text-blue-100 text-sm opacity-90">Fill in the details to enroll in S-Tech Solutions</p>
        </div>
        
        {status.type === "success" ? (
          <div className="p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Application Sent!</h3>
              <p className="text-gray-600 text-sm mt-1">We've received your request. Our counselor will contact you soon.</p>
            </div>
            
            <div className="bg-blue-50 border-2 border-dashed border-blue-200 rounded-2xl p-6 relative group">
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">Your Unique Student ID</p>
              <p className="text-3xl font-black text-blue-800 tracking-wider">{status.studentId}</p>
              <p className="text-[10px] text-blue-400 mt-2 italic">*Please save this ID for your attendance portal</p>
            </div>

            <button onClick={onClose} className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-800 transition-all">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="+91 ..."
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Email Address</label>
              <input 
                type="email" 
                name="email"
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                placeholder="example@mail.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Select Course</label>
              <select 
                name="course"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all appearance-none"
                value={formData.course}
                onChange={(e) => setFormData({...formData, course: e.target.value})}
              >
                <option>Full Stack Web Development</option>
                <option>Data Science & ML</option>
                <option>Cloud Computing</option>
                <option>Cyber Security</option>
                <option>Python Full Stack</option>
                <option>Java Full Stack</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Message (Optional)</label>
              <textarea 
                name="message"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all h-24 resize-none"
                placeholder="How can we help you?"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            {error && (
              <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 animate-pulse">
                {error}
              </div>
            )}

            <button 
              disabled={status.type === "loading"}
              type="submit" 
              className="w-full bg-blue-700 text-white font-bold py-4 rounded-2xl hover:bg-blue-800 transition-all shadow-xl mt-2 flex items-center justify-center gap-2"
            >
              {status.type === "loading" ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Submit Application <Icons.LinkedIn /></> /* Using an icon for style */
              )}
            </button>
            
            <p className="text-[10px] text-center text-gray-400">
              Safe & Secure. Your data is protected under S-Tech privacy guidelines.
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}

// ================= NAVBAR =================
function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav 
      className="shadow-md sticky top-0 z-50 h-12 md:h-14 flex items-center bg-white"
    >
      {/* Background with diagonal split - Reverted to original 25% split */}
      <div 
        className="absolute inset-0 w-full h-full transition-all duration-500" 
        style={{ 
          background: 'linear-gradient(135deg, white 25%, #0a192f 25%)',
          zIndex: 0
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 w-full flex items-center justify-between relative z-10 h-full">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center h-full">
          <img 
            src={LOGO} 
            className="h-10 md:h-12 w-auto object-contain" 
            alt="S-Tech Solutions Logo" 
          />
        </Link>

        {/* Right side container for Links and Icons */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8 text-white ml-auto">
          {/* Links moved to the right */}
          <div className="flex items-center gap-4 lg:gap-6 text-xs lg:text-sm font-semibold">
            <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link>
            <Link to="/interview" className="hover:text-blue-400 transition-colors whitespace-nowrap">Interview Prep</Link>
            <Link to="/attendance" className="hover:text-blue-400 transition-colors whitespace-nowrap">Attendance</Link>
            <Link to="/about" className="hover:text-blue-400 transition-colors">About</Link>
          </div>

          {/* Vertical Divider */}
          <div className="h-5 w-px bg-gray-600 hidden lg:block"></div>

          {/* Icons and Contact */}
          <div className="flex items-center gap-3 lg:gap-4">
            <a href="#" className="hover:text-blue-400 transition-transform hover:scale-110"><Icons.LinkedIn /></a>
            <a href="#" className="hover:text-pink-400 transition-transform hover:scale-110"><Icons.Instagram /></a>
            <a href="tel:+1234567890" className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 px-3 py-1.5 rounded-full text-[10px] lg:text-xs font-bold transition-all shadow-lg whitespace-nowrap">
              <Icons.Phone />
              <span>Contact</span>
            </a>
          </div>
        </div>

        {/* Mobile menu button */}
        <button 
          onClick={() => setOpen(!open)} 
          className="md:hidden text-white p-1.5 rounded-lg bg-white/10 backdrop-blur-sm"
        >
          {open ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {/* Mobile menu - Animated Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#0a192f] border-t border-gray-800 shadow-2xl md:hidden z-50 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
                { name: 'Interview Preparation', path: '/interview' },
                { name: 'Attendance Portal', path: '/attendance' },
                { name: 'About Us', path: '/about' },
              ].map((link, i) => (
                <Link 
                  key={i}
                  to={link.path} 
                  onClick={() => setOpen(false)}
                  className="text-white text-lg font-medium hover:text-blue-400 flex justify-between items-center group border-b border-gray-800 pb-2"
                >
                  {link.name}
                  <svg className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              ))}
              
              <div className="flex justify-center gap-8 text-white py-4 mt-2">
                <a href="#" className="hover:text-blue-400"><Icons.LinkedIn /></a>
                <a href="#" className="hover:text-pink-400"><Icons.Instagram /></a>
                <a href="tel:+1234567890" className="hover:text-green-400"><Icons.Phone /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ================= HOME =================
function Home({ onEnroll }) {
  return (
    <div className="space-y-16">
      {/* HERO */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Learn. Innovate.
            <br />
            <span className="text-blue-700">Succeed.</span>
          </h1>
          <p className="text-gray-600 mb-8 text-lg">
            Advance your skills with industry-oriented courses, certifications,
            and expert-led interview preparation.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/services" className="bg-blue-700 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:shadow-blue-200 transition-all">
              Explore Courses
            </Link>
            <Link to="/about" className="border-2 border-gray-200 px-8 py-3 rounded-2xl font-bold hover:bg-gray-50 transition-all">
              know More...
            </Link>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <img
            src={IMAGES.hero}
            className="relative rounded-3xl h-[400px] w-full object-cover shadow-2xl"
          />
        </div>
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
            { 
              title: "Full Stack Web Development", 
              desc: "Master both frontend and backend technologies including React, Node.js, and databases to build complete, scalable web applications." 
            },
            { 
              title: "Data Science & ML", 
              desc: "Learn to analyze complex data, build predictive models, and implement machine learning algorithms using Python and modern AI frameworks." 
            },
            { 
              title: "Cloud Computing", 
              desc: "Explore cloud infrastructure, virtualization, and DevOps practices with hands-on training in AWS, Azure, and Google Cloud platforms." 
            },
            { 
              title: "Cyber Security", 
              desc: "Protect systems and networks from digital attacks by mastering ethical hacking, cryptography, and advanced security protocols." 
            },
          ].map((course, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:border-blue-200 transition-all duration-300"
            >
              <img src={IMAGES.courses} className="h-32 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-6">
                  {course.desc}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-blue-700 text-[10px] font-extrabold uppercase tracking-wider">
                    View Syllabus
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <button 
                    onClick={() => onEnroll(course.title)}
                    className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-[10px] font-bold hover:bg-blue-700 hover:text-white transition-all shadow-sm"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-4 gap-6 bg-blue-700 text-white p-8 rounded-2xl shadow-lg">
        {[
          "50+ Courses",
          "10+ Certifications",
          "Expert Trainers",
          "100% Practical",
        ].map((s, i) => (
          <div 
            key={i} 
            className="text-center font-bold border border-blue-400/30 rounded-xl p-4 hover:bg-blue-600 transition-colors cursor-default"
          >
            {s}
          </div>
        ))}
      </section>

      {/* INTERVIEW + ATTENDANCE */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Interview Ready</h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Bridge the gap between learning and employment. Our career experts help you master the skills needed to crack top-tier technical interviews.
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "Professional Resume Building",
                "Unlimited Mock Interviews",
                "Soft Skills & Communication",
                "LinkedIn Profile Optimization"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center text-sm text-gray-700">
                  <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <img
              src={IMAGES.interview}
              className="rounded-xl h-48 w-full object-cover shadow-md border border-gray-100"
              alt="Interview Preparation"
            />
            <Link to="/interview" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-colors shadow-lg text-center block">
              Enroll for Prep
            </Link>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">Attendance Portal</h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Stay on track with your learning journey. Log your daily attendance, monitor your progress, and maintain the consistency required for success.
            </p>
          </div>
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-xl bg-gray-50 border border-gray-100 shadow-inner">
              <img
                src={IMAGES.attendance}
                className="h-64 w-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                alt="Attendance System"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <Link to="/attendance" className="w-full border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white font-bold py-3 rounded-xl transition-all shadow-md active:scale-95 text-center block">
              Mark My Attendance
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// ================= SERVICES PAGE =================
function Services({ onEnroll }) {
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

      <div className="bg-blue-700 text-white p-10 rounded-3xl text-center shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0 L100 100 L0 100 Z" fill="white"/></svg>
        </div>
        <h3 className="text-2xl font-bold mb-3 relative z-10">
          Start Your Career Journey
        </h3>
        <p className="text-blue-100 mb-6 max-w-lg mx-auto relative z-10">
          Learn step-by-step from basics to advanced with real projects and expert guidance.
        </p>
        <button 
          onClick={() => onEnroll()}
          className="bg-white text-blue-700 px-10 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition-all relative z-10"
        >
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
  const today = new Date().toISOString().split('T')[0];
  const [formData, setFormData] = useState({
    studentId: "",
    date: today,
    course: "Full Stack Web Development"
  });
  const [status, setStatus] = useState({ type: "idle", message: "" });

  // List of valid IDs provided by the user
  const VALID_IDS = ["ST-964631-228", "ST-695219-580", "ST-352177-451", "ST-262402-592"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "" });

    // 1. Date Security Check (Ensure only today's date)
    if (formData.date !== today) {
      setStatus({ 
        type: "error", 
        message: "Unauthorized Date: Attendance can only be marked for the current day." 
      });
      return;
    }

    // 2. Validate Student ID (Hardcoded list only)
    const isIdValid = VALID_IDS.includes(formData.studentId.trim());

    if (!isIdValid) {
      setTimeout(() => {
        setStatus({ 
          type: "error", 
          message: "Student ID not found. Please ensure you are using a valid ID." 
        });
      }, 800);
      return;
    }

    // 3. Duplicate Prevention (Hidden check for today)
    const dailyLogs = JSON.parse(localStorage.getItem('stech_daily_check') || '[]');
    const checkKey = `${formData.studentId.trim()}_${today}`;
    
    if (dailyLogs.includes(checkKey)) {
      setStatus({ 
        type: "error", 
        message: "Access Denied: Already registered for today!" 
      });
      return;
    }

    try {
      // 4. Store Properly in Attendance Formspree (New URL)
      const response = await fetch("https://formspree.io/f/xaqvyrbk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          formType: "Daily Attendance Log",
          submissionTime: new Date().toLocaleString('en-IN')
        })
      });

      if (response.ok) {
        // Save check key locally to prevent duplicate
        localStorage.setItem('stech_daily_check', JSON.stringify([...dailyLogs, checkKey]));

        setStatus({ 
          type: "success", 
          message: `Attendance marked successfully for ${formData.studentId}!` 
        });

        // Clear input fields (except date which is auto-set)
        setFormData(prev => ({
          ...prev,
          studentId: ""
        }));

      } else {
        setStatus({ type: "error", message: "Sync failed. Please try again." });
      }
    } catch (err) {
      setStatus({ type: "error", message: "Network error. Please check your connection." });
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 space-y-16">
      <div className="text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
        >
          Attendance Portal
        </motion.h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Secure ID card access attendance system. Enter your unique credentials to verify your presence for today's session.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Illustration & Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <img
              src={IMAGES.attendance}
              className="relative rounded-[2rem] shadow-2xl h-[450px] w-full object-cover border-4 border-white"
              alt="Attendance System"
            />
          </div>
        </motion.div>

        {/* Right: Attendance Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 relative overflow-hidden h-full flex flex-col justify-center"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
          
          {status.type === "success" ? (
            <div className="text-center py-10 space-y-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Verified!</h3>
                <p className="text-gray-600 leading-relaxed">{status.message}</p>
              </div>
              <button 
                onClick={() => setStatus({ type: "idle", message: "" })}
                className="w-full bg-blue-700 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-blue-800 transition-all"
              >
                Mark Another Session
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Student ID</label>
                <input
                  required
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-mono text-xl tracking-tighter"
                  placeholder="ST-XXXXXX-XXX"
                  value={formData.studentId}
                  onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Today's Date</label>
                <input 
                  type="date" 
                  readOnly
                  disabled
                  className="w-full p-4 bg-gray-100 border border-gray-200 rounded-2xl focus:ring-0 outline-none cursor-not-allowed opacity-70 font-semibold text-gray-600"
                  value={formData.date}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Course Session</label>
                <select 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none appearance-none"
                  value={formData.course}
                  onChange={(e) => setFormData({...formData, course: e.target.value})}
                >
                  <option>Full Stack Web Development</option>
                  <option>Data Science & ML</option>
                  <option>Cloud Computing</option>
                  <option>Cyber Security</option>
                </select>
              </div>

              {status.type === "error" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-50 text-red-600 text-xs p-4 rounded-2xl border border-red-100 font-medium leading-relaxed"
                >
                  {status.message}
                </motion.div>
              )}

              <button 
                disabled={status.type === "loading"}
                className="w-full bg-blue-700 text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-blue-800 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {status.type === "loading" ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>Verify & Mark Attendance <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></>
                )}
              </button>
            </form>
          )}
        </motion.div>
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
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 2xl:grid-cols-4 gap-6">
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
          <p className="text-sm text-gray-400">s.techsolutioninstitute@gmail.com</p>
              <p className="text-sm text-gray-400">+91 7981941254</p>
                  <p className="text-sm text-gray-400"></p>
        </div>
        
        
      </div>
    
      <div className="flex justify-between ">
    
      <span className="text-right text-gray-500 pb-4"></span>
      <span className="text-center text-gray-500 pb-4">© 2025 S-Tech</span>
    
    <p className="pr-5">
      <span className="text-center text-white pb-2 ">Founder </span><br/>
    <span className="text-center text-white ">Mr. Raj Kumar</span>
   
    </p>
    </div>

    </footer>
  );
}

// ================= APP =================
export default function App() {
  const [enrollData, setEnrollData] = useState({ isOpen: false, course: "" });

  const openEnroll = (course = "") => setEnrollData({ isOpen: true, course });
  const closeEnroll = () => setEnrollData({ isOpen: false, course: "" });

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />

        <main className="flex-grow max-w-7xl mx-auto p-4 md:p-8 w-full">
          <Routes>
            <Route path="/" element={<Home onEnroll={openEnroll} />} />
            <Route path="/services" element={<Services onEnroll={openEnroll} />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <Footer />

        {/* Global Enrollment Modal */}
        <AnimatePresence>
          {enrollData.isOpen && (
            <EnrollModal 
              isOpen={enrollData.isOpen} 
              onClose={closeEnroll} 
              initialCourse={enrollData.course} 
            />
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}
