import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import nicecafeImg from '../public/assets/projects/nicecafe.png';
import fidelImg from '../public/assets/projects/fidel.png'
import markatoImg from '../public/assets/projects/markato.png'
import jobportalImg from '../public/assets/projects/jobportal.png'
import ProjectItem from './ProjectItem';

const Projects = () => {
  return (
    <div id='projects' className='w-full'>
      <div className='max-w-[1240px] mx-auto px-2 py-16'>
        <p className='text-xl tracking-widest uppercase text-[#5651e5]'>
          Projects
        </p>
        <h2 className='py-4'>What I&apos;ve Built</h2>
        <div className='grid md:grid-cols-2 gap-8'>
          <ProjectItem
            title='E-commerce Platform'
            backgroundImg={markatoImg}
            projectUrl='/markato'
            tech='React JS'
          />
          <ProjectItem
            title='Restaurant ordering App'
            backgroundImg={nicecafeImg}
            projectUrl='/nicecafe'
            tech='React JS'

          />

          <ProjectItem
            title='Learning Managment System'
            backgroundImg={fidelImg}
            projectUrl='/fidel'
            tech='React JS'

          />

          <ProjectItem
            title='Job portal App'
            backgroundImg={jobportalImg}
            projectUrl='/jobportal'
            tech='Next JS'

          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
