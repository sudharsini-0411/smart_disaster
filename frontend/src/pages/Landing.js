import React from 'react';
import { Link } from 'react-router-dom';

import logo from '../background/What-is-a-disaster-recovery-plan-concept-image.webp';

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <nav className="glass-dark text-white shadow-2xl sticky top-0 z-50 border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-10 h-10 rounded-full object-cover shadow-lg" />
            Smart Disaster Response
          </h1>
          <div className="flex gap-4">
            <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold transition-all shadow-lg">
              Login
            </Link>
            <Link to="/register" className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 font-semibold transition-all shadow-lg">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20 animate-fadeInUp">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl text-shadow-lg leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Smart Disaster Response
            </span>
            <br />
            <span className="text-white">& Resource Allocation System</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 mb-8 drop-shadow-lg max-w-4xl mx-auto leading-relaxed">
            Real-time disaster reporting, rescue team coordination, and emergency response management powered by cutting-edge technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-blue-600 hover:to-purple-700 font-bold text-lg shadow-2xl transform hover:scale-105 transition-all">
              Get Started Now
            </Link>
            <Link to="/login" className="glass-dark text-white border-2 border-white/30 px-8 py-4 rounded-xl hover:bg-white/20 font-bold text-lg shadow-xl transform hover:scale-105 transition-all">
              Login to Dashboard
            </Link>
          </div>
        </div>

        {/* Key Features */}
        <div className="max-w-7xl mx-auto glass-dark rounded-2xl shadow-2xl p-8 mb-16 border border-white/10">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "For Users",
                features: ["Report disasters instantly", "Find nearby rescue teams", "Emergency services contact", "Real-time location tracking", "Profile management"],
                color: "blue"
              },
              {
                title: "For Admins",
                features: ["View all disaster reports", "Assign rescue teams", "Track active users", "Monitor team status", "Manage resources"],
                color: "purple"
              },
              {
                title: "For Team Members",
                features: ["View assigned tasks", "Track user locations", "Update task status", "Notify admin on completion", "Emergency coordination"],
                color: "green"
              }
            ].map((section) => (
              <div key={section.title} className="text-center bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all border border-white/20 hover:scale-105">
                <h3 className={`text-2xl font-bold text-${section.color}-400 mb-4`}>{section.title}</h3>
                <ul className="text-blue-200 text-left space-y-3">
                  {section.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className={`text-${section.color}-400 mr-2 font-bold`}>+</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="max-w-7xl mx-auto glass-dark rounded-2xl shadow-2xl p-8 mb-16 border border-white/10">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Register & Login", desc: "Create an account as a User, Admin, or Team Member. Login to access your role-based dashboard.", color: "blue" },
              { step: "2", title: "Report a Disaster", desc: "Users can report disasters instantly with location details. Admins receive all reports in real-time.", color: "red" },
              { step: "3", title: "Assign Rescue Teams", desc: "Admins assign nearby rescue teams to reported disasters using geospatial team lookup.", color: "purple" },
              { step: "4", title: "Track & Coordinate", desc: "Team members view assigned tasks, track user locations, and update task status in real-time.", color: "green" },
              { step: "5", title: "Emergency Contact", desc: "Directly call or message rescue teams and emergency services (101, 102, 100, 112) from the app.", color: "yellow" },
              { step: "6", title: "Resolve & Close", desc: "Teams notify admin on task completion. Admins update disaster status to resolved.", color: "teal" }
            ].map((item) => (
              <div key={item.step} className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20 hover:scale-105 transition-all">
                <div className="flex items-center mb-3">
                  <span className={`text-xs font-bold text-${item.color}-400 bg-${item.color}-400/20 px-3 py-1 rounded-full`}>Step {item.step}</span>
                </div>
                <h3 className={`text-lg font-bold text-${item.color}-400 mb-2`}>{item.title}</h3>
                <p className="text-blue-200 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Services */}
        <div className="max-w-7xl mx-auto glass-dark border-2 border-red-500/50 rounded-2xl p-8 mb-16 shadow-2xl">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">Emergency Services</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { service: "Fire Service", number: "101", color: "red" },
              { service: "Ambulance", number: "102", color: "green" },
              { service: "Police", number: "100", color: "blue" },
              { service: "Emergency", number: "112", color: "purple" }
            ].map((e) => (
              <div key={e.service} className="bg-gradient-to-br from-white/20 to-white/10 rounded-xl p-6 text-center shadow-lg hover:shadow-2xl transition-all border-2 border-white/20 hover:scale-105">
                <h3 className={`font-bold text-${e.color}-400 text-lg mb-2`}>{e.service}</h3>
                <p className="text-3xl font-bold text-white mb-3">{e.number}</p>
                <a href={`tel:${e.number}`} className={`bg-${e.color}-500 text-white px-4 py-2 rounded-lg hover:bg-${e.color}-600 transition-colors text-sm font-semibold shadow-lg block`}>
                  Call Now
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="text-center">
          <div className="glass-dark rounded-2xl p-8 mb-8 border border-white/10">
            <p className="text-white text-xl drop-shadow-lg mb-6">
              Integrated with NDRF, Indian Red Cross, NCC & Emergency Services
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="glass-dark border-2 border-white/30 px-8 py-4 rounded-xl font-bold text-white hover:bg-white/20 transition-all shadow-xl">
                Get Started Today
              </Link>
              <Link to="/login" className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all shadow-xl border border-white/20">
                Already have an account?
              </Link>
            </div>
          </div>
          <div className="text-blue-300 text-sm">
            <p>© 2026 Smart Disaster Response System. Saving lives through technology.</p>
            <p className="mt-1 text-gray-300">Created by <span className="font-semibold text-white">Sudharsini R</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
