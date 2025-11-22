// import Link from 'next/link';
// import React from 'react';
// import { AiOutlineMail } from 'react-icons/ai';
// import { BsFillPersonLinesFill } from 'react-icons/bs';
// import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

// const Main = () => {
//   return (
//     <div id='home' className='w-full h-screen text-center'>
//       <div className='max-w-[1240px] w-full h-full mx-auto p-2 flex justify-center items-center'>
//         <div>
//           <p className='uppercase text-sm tracking-widest text-gray-600'>
//             LET&#39;S BUILD SOMETHING TOGETHER
//           </p>
//           <h1 className='py-4 text-gray-700'>
//             Hi, I&#39;m <span className='text-[#5651e5]'> Mussie</span>
//           </h1>
//           <h1 className='py-2 text-gray-700'>A Full stack Web Developer</h1>
//           <p className='py-4 text-gray-600 sm:max-w-[70%] m-auto'>
//             I’m focused on building responsive front-end web applications
//             integrating back-end technologies.
//           </p>
//           <div className='flex items-center justify-between max-w-[330px] m-auto py-4'>
//             <a
//               href='https://www.linkedin.com/in/mussie-mesfin-8828bb397/'
//               target='_blank'
//               rel='noreferrer'
//             >
//               <div className='rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300'>
//                 <FaLinkedinIn />
//               </div>
//             </a>
//             <a
//               href='https://github.com/mussie98'
//               target='_blank'
//               rel='noreferrer'
//             >
//               <div className='rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300'>
//                 <FaGithub />
//               </div>
//             </a>
//             <Link href='/#contact'>
//               <div className='rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300'>
//                 <AiOutlineMail />
//               </div>
//             </Link>
//             <Link href='/resume'>
//               <div className='rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300'>
//                 <BsFillPersonLinesFill />
//               </div>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Main;
import Link from "next/link";
import React from "react";
import { AiOutlineMail } from "react-icons/ai";
import { BsFillPersonLinesFill } from "react-icons/bs";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";


const Main = () => {
  return (
    <div
      id="home"
      className="w-full h-screen text-center bg-[url('/banner.jpg')] bg-cover bg-center bg-no-repeat relative"
    >
      {/* Optional dark overlay for text contrast */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="max-w-[1240px] w-full h-full mx-auto p-2 flex justify-center items-center relative z-10">
        <div>
          <p className="uppercase text-sm tracking-widest text-gray-300">
            LET&#39;S BUILD SOMETHING TOGETHER
          </p>
          <h1 className="py-4 text-white">
            Hi, I&#39;m <span className="text-[#5651e5]">Mussie A. Mesfin</span>
          </h1>
          <h1 className="py-2 text-gray-200">A Full Stack Web Developer</h1>
          <p className="py-4 text-gray-300 sm:max-w-[70%] m-auto">
            I’m focused on building responsive front-end web applications
            integrating back-end technologies.
          </p>

          <div className="flex items-center justify-between max-w-[330px] m-auto py-4">
            <a
              href="https://www.linkedin.com/in/mussie-mesfin-8828bb397/"
              target="_blank"
              rel="noreferrer"
            >
              <div className="rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300 bg-white/10">
                <FaLinkedinIn className="text-white" />
              </div>
            </a>

            <a
              href="https://github.com/mussie98"
              target="_blank"
              rel="noreferrer"
            >
              <div className="rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300 bg-white/10">
                <FaGithub className="text-white" />
              </div>
            </a>

            <Link href="/#contact">
              <div className="rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300 bg-white/10">
                <AiOutlineMail className="text-white" />
              </div>
            </Link>

            <Link href="/resume">
              <div className="rounded-full shadow-lg shadow-gray-400 p-6 cursor-pointer hover:scale-110 ease-in duration-300 bg-white/10">
                <BsFillPersonLinesFill className="text-white" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
