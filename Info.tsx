import React from "react";
import "../styles/Info.css";

interface Experience {
  role: string;
  duration: string;
  company: string;
  location?: string;
  details: string[];
}

interface Education {
  degree: string;
  duration: string;
  institution: string;
  location?: string;
  cgpa?: string;
}

interface Certification {
  name: string;
}

export default function Info() {
  const experiences: Experience[] = [
    {
      role: "Training and Developer",
      duration: "Dec 2022 – May 2023",
      company: "RKJ Technologies Pvt Ltd",
      location: "Hyderabad",
      details: [
        "Implemented Python-based pattern algorithms and explored Machine Learning concepts.",
        "Developed Car Price Prediction using Multiple Linear Regression.",
        "Collaborated with team members on debugging, testing, and code optimization.",
      ],
    },
  ];

  const education: Education[] = [
    {
      degree: "B.Tech in CSE",
      duration: "Sep 2023 – Present",
      institution: "Mahatma Gandhi Institute of Technology",
      location: "Hyderabad",
      cgpa: "8.98",
    },
    {
      degree: "Diploma in CSE",
      duration: "Sep 2020 – May 2023",
      institution: "Government Polytechnic College, Masab Tank",
      location: "Hyderabad",
      cgpa: "9.84",
    },
    {
      degree: "SSC",
      duration: "Jun 2019 – Apr 2020",
      institution: "Liberty High School",
      location: "Nizamabad",
      cgpa: "10.0",
    },
  ];

  const certifications: Certification[] = [
    { name: "Salesforce Virtual Internship" },
    { name: "Smart India Hackathon Participation" },
    { name: "District-Level Essay Writing" },
    { name: "Master Typing Project" },
    { name: "Online Voting System" },
    { name: "SimpliLearn IoT Certification" },
    { name: "MERN Stack Development Certificate" },
  ];

  return (
    <div className="info-section section">
      {/* Experience */}
      <h2>Experience</h2>
      <div className="info-grid" id="experience">
        {experiences.map((exp, idx) => (
          <div key={idx} className="info-card">
            <h3>{exp.role}</h3>
            <p className="info-duration">{exp.duration}</p>
            <p className="info-company">
              {exp.company}{exp.location ? `, ${exp.location}` : ""}
            </p>
            <ul>
              {exp.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>

      {/* Education */}
      <h2>Education</h2>
      <div className="info-grid" id="education">
        {education.map((edu, idx) => (
          <div key={idx} className="info-card">
            <h3>{edu.degree}</h3>
            <p className="info-duration">{edu.duration}</p>
            <p className="info-company">
              {edu.institution}{edu.location ? `, ${edu.location}` : ""}{edu.cgpa ? ` | CGPA: ${edu.cgpa}` : ""}
            </p>
          </div>
        ))}
      </div>

      {/* Certifications & Publications */}
      <div className="certifications-section">
        <h2>Certifications & Publications</h2>
        <div className="cert-list"  id="certifications">
          {certifications.map((cert, idx) => (
            <div key={idx} className="cert-item">{cert.name}</div>
          ))}
        </div>
      </div>
    </div>
  );
}