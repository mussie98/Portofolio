import React from 'react';

const experiences = [
  {
    title: "Front-End Developer",
    company: "Tekstar Solutions/Habeshapros",
    date: "Jan 2025 – Nov 2025",
    location: "Remote, USA",
    responsibilities: [
      "Maintained and enhanced the performance, scalability, and responsiveness of a dynamic online learning platform.",
      "Updated and refactored existing codebases to adopt best practices in React.js and modern JavaScript.",
      "Integrated RESTful APIs to dynamically fetch and display content, optimizing data rendering processes,Utilizing Git/GitHub for version control and Jira for project management.",
    ],
  },
  {
    title: "React Developer",
    company: "Techstar/Habeshapros-Internship ",
    date: "Sep 2024 – Jan 2025",
    location: "Remote, USA",
    responsibilities: [
      "Built and deployed four interactive web applications using vite React.js,Next.js demonstrating proficiency in building reusable components and managing application state.",
    ],
  },

  {
    title: "Fullstack web Developer/React Developer",
    company: "Evangadi Networks-Internship",
    date: "June 2023 – Jun 2024",
    location: "Remote, USA",
    responsibilities: [
      "Developed full-stack web applications by cloning platforms like Netflix and Amazon, and re-built responsive Apple static web pages. Integrated APIs, managed state in React, and deployed projects using Firebase.",
    ],
  },

];

const Experience = () => {
  return (
    <section id="experience" className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Professional Experience</h2>
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="border-l-4 border-blue-500 pl-4">
            <h3 className="text-xl font-semibold text-gray-900">{exp.title}</h3>
            <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-gray-600 mt-1">
              <span>{exp.company}</span>
              <span>{exp.location}</span>
              {exp.date && <span>{exp.date}</span>}
            </div>
            <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
              {exp.responsibilities.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
