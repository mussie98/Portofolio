import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import AboutImg from '../public/assets/about2.jpg';

const About = () => {
  return (
    <div id="about" className="w-full md:h-screen p-2 flex items-center py-16">
      <div className="max-w-[1240px] m-auto md:grid grid-cols-3 gap-8">
        <div className="col-span-2">
          <p className="uppercase text-xl tracking-widest text-[#5651e5]">
            About
          </p>
          <h2 className="py-4">Who I Am</h2>
          <p className="py-2 text-gray-600">
            Hi, I’m Mussie — a Full Stack Web Developer passionate about
            building responsive, efficient, and user-focused web applications. I
            specialize in React, Next.js, Node.js, MongoDB, and MySQL, creating
            seamless front-end interfaces and reliable back-end systems. I have
            hands-on experience with API integration, cloud deployment on Render
            and Vercel, and tools like GitHub and Jira for version control and
            project collaboration. I also work with AWS and Firebase to deliver
            secure, scalable, and high-performance solutions that bring ideas to
            life.
          </p>

          <Link href="/#projects">
            <p className="py-2 text-gray-600 underline cursor-pointer">
              Check out some of my latest projects.
            </p>
          </Link>
        </div>
        <div className="w-full h-auto m-auto shadow-xl shadow-gray-400 rounded-xl flex items-center justify-center p-4 hover:scale-105 ease-in duration-300">
          <Image src={AboutImg} className="rounded-xl" alt="/" />
        </div>
      </div>
    </div>
  );
};

export default About;
