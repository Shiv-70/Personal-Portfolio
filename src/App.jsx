import './app.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {


  return (
    <>
      <Navbar />

      <section id='home' className='flex flex-col justify-center items-center text-center max-[424px]:relative top-10 md:h-140 
       h-120 max-[424px]:h-140'>
        <div className='max-w-[1100px]'>
          <h1 className='md:text-[clamp(2.5rem,8vw,4rem)] text-[clamp(2.2rem,7vw,2.9rem)] mb-4 font-bold bg-gradient-to-r 
           from-white to-sky-400 bg-clip-text 
          text-transparent leading-tight'>Hi, I'm Shivam Ghadi</h1>
          <h2 className='md:text-2xl text-xl text-sky-300 mb-6 font-light tracking-[1px]'>Aspiring Artificial Intelligence</h2>
          <p className='md:text-[1.1rem] text-[0.9rem] leading-[1.8] text-slate-300 mb-10'>I am a passionate software engineering 
            student who loves building efficient, scalable, and user-friendly applications. I enjoy solving problems using data 
            structures, algorithms, and modern web technologies.</p>
          <a href="#projects">
            <button className='mr-4 bg-sky-400 text-slate-900 shadow-[0_4px_14px_0_rgba(56,189,248,0.39)] 
            md:py-[14px] py-[10px] md:px-8 px-5 rounded-lg font-semibold transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] 
            hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(56,189,248,0.6)] cursor-pointer'>View Projects</button>
          </a>
          <button onClick={() => window.open("/resume.pdf", "_blank")} className='mr-4 mt-4 bg-slate-700 text-white md:py-[14px] 
            py-[10px] md:px-8 px-5 rounded-lg font-semibold transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-slate-600 
            hover:-translate-y-1 cursor-pointer'>
            Download Resume</button>
          {/* <button className='border-2 border-sky-400 text-sky-400 bg-transparent py-[13px] px-8 rounded-lg font-semibold 
            transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-sky-400 hover:text-slate-900 
            hover:-translate-y-1 cursor-pointer'>Contact Me</button> */}
        </div>
      </section>



      <section id='about' className='md:pt-5 pt-10 md:px-[10%] h-min-150'>
        <h1 className='flex justify-center md:justify-start text-[2.5rem] font-semibold text-sky-400 mb-2'>About Me</h1>
        <div className='flex flex-wrap-reverse md:flex-nowrap justify-between items-center md:gap-0 gap-7 md:space-x-12'>
          <div className='about-me w-200'>
            <p className='text-[1.1rem] leading-[1.8] text-slate-300'>I’m an enthusiastic IT student with a strong interest in
              Full Stack Web Development. I have hands-on experience with Python and Java, and I enjoy building creative,
              responsive, and user-friendly web applications. I’m passionate about exploring new technologies, learning by doing,
              and improving my coding skills through real-world projects. Currently, I’m focusing on strengthening my knowledge in
              both front-end and back-end development to become a skilled full stack developer. I’m open to internship
              opportunities, remote projects, and collaborations that help me grow as a developer and gain industry experience.</p>
          </div>
          <div className='my-photo flex flex-col justify-center items-center w-200'>
            <img src="./Photo.jpg" alt="" className='w-80 md:h-80 rounded-[20px] border-[3px] border-sky-400 
            transition-transform duration-300 ease-in-out hover:scale-105' />
            <div className='social-media h-full w-fit mt-5 py-[10px] px-[18px] rounded-xl flex gap-[18px] backdrop-blur-md 
           bg-white/10 border border-white/15 transition duration-300 ease-in-out hover:border-sky-400 
           hover:bg-[rgba(56,189,248,0.05)]'>
              <a href="https://www.linkedin.com/in/shivam-ghadi-05591b291/" target="_blank" className='transition-transform duration-200 ease-in-out hover:scale-120 cursor-pointer'>
                <img src="linkedin.svg" alt=""
                  className='w-[26px] h-[26px] rounded-none border-0 m-0 bg-transparent object-contain' /></a>
              <a href="https://github.com/Shiv-70" target="_blank" className='transition-transform duration-200 ease-in-out hover:scale-120 cursor-pointer'>
                <img src="./GitHub.svg" alt=""
                  className='w-[26px] h-[26px] rounded-none border-0 m-0 bg-transparent object-contain' /></a>
            </div>
          </div>
        </div>
      </section>



      <section id='skills' className='md:py-20 py-15 md:px-[10%] bg-transparent relative z-1'>
        <h2 className='flex justify-center md:text-[2.5rem] text-[2rem] font-semibold text-sky-400 md:mb-15'>Technical Skills</h2>

        <div class="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[25px] mt-[30px]">
          <div class='bg-white/5 p-[30px] rounded-[15px] border border-white/10 backdrop-blur-lg transition-all duration-300
             ease-in-out text-center opacity-100 translate-y-0 hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <h3 className='mb-5 text-sky-300 text-[1.4rem]'>Programming</h3>
            <div class='icon flex justify-center gap-[15px] text-[2.5rem] mb-5 flex-wrap'>
              <img src="python.png" alt="" className='w-12 h-12' />
              <img src="javascript.png" alt="" className='w-12 h-12' />
              <img src="java.jpg" alt="" className='w-11 h-11' />
            </div>
            <ul className='list-none text-left inline-block'>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                Python</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                JavaScript</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                Java</li>
            </ul>
          </div>

          <div class='bg-white/5 p-[30px] rounded-[15px] border border-white/10 backdrop-blur-lg transition-all duration-300
             ease-in-out text-center opacity-100 translate-y-0 hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <h3 className='mb-5 text-sky-300 text-[1.4rem]'>Web Development</h3>
            <div class='icon flex justify-center gap-[15px] text-[2.5rem] mb-5 flex-wrap'>
              <img src="react.png" alt="" className='w-12 h-12' />
              <img src="html.svg" alt="" className='w-12 h-12' />
              <img src="css.png" alt="" className='w-12 h-12' />
            </div>
            <ul className='list-none text-left inline-block'>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                React.js / Node.js</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                Express.js</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                HTML5 / CSS3</li>
            </ul>
          </div>

          <div class='bg-white/5 p-[30px] rounded-[15px] border border-white/10 backdrop-blur-lg transition-all duration-300
             ease-in-out text-center opacity-100 translate-y-0 hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <h3 className='mb-5 text-sky-300 text-[1.4rem]'>Tools</h3>
            <div class='icon flex justify-center gap-[15px] text-[2.5rem] mb-5 flex-wrap'>
              <img src="GitHub.svg" alt="" className='w-11 h-11' />
              <img src="linux.svg" alt="" className='w-11 h-11' />
              <img src="vscode.svg" alt="" className='w-11 h-11' />
            </div>
            <ul className='list-none text-left inline-block'>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                Git &amp; GitHub</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                Linux</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                VS Code</li>
            </ul>
          </div>

          <div class='bg-white/5 p-[30px] rounded-[15px] border border-white/10 backdrop-blur-lg transition-all duration-300
             ease-in-out text-center opacity-100 translate-y-0 hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <h3 className='mb-5 text-sky-300 text-[1.4rem]'>Core Concepts</h3>
            <div class='icon flex justify-center gap-[15px] text-[2.5rem] mb-5 flex-wrap'></div>
            <ul className='list-none text-left inline-block'>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                Data Structures &amp; Algorithms</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                OOPs &amp; DBMS</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                Computer Networks</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                Operating Systems</li>
            </ul>
          </div>
          <div class='bg-white/5 p-[30px] rounded-[15px] border border-white/10 backdrop-blur-lg transition-all duration-300
             ease-in-out text-center opacity-100 translate-y-0 hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <h3 className='mb-5 text-sky-300 text-[1.4rem]'>Databases</h3>
            <div class='icon flex justify-center gap-[15px] text-[2.5rem] mb-5 flex-wrap'>
              <img src="mongodb.svg" alt="" className='w-12 h-12' />
              <img src="mysql.svg" alt="" className='w-12 h-12' />
              <img src="postgresql.svg" alt="" className='w-12 h-12' />
            </div>
            <ul className='list-none text-left inline-block'>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                MongoDB (NoSQL)</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                MySQL (SQL)</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                PostgreSQL</li>
              <li className='text-slate-300 mb-2 text-[0.95rem] relative pl-5'>
                <span className='absolute left-0 text-sky-400'>▹</span>
                REST APIs</li>
            </ul>
          </div>
        </div>
      </section>



      <section id="projects" className='md:py-20 md:px-[10%]'>
        <h2 className='flex justify-center md:text-[2.5rem] text-[1.9rem] font-semibold text-sky-400 md:mb-15'>Featured Projects</h2>

        <div className='grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-[30px] mt-10'>
          <div className='opacity-100 translate-y-0 bg-white/5 border border-white/10 rounded-[20px] p-[30px] transition-all 
           duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden backdrop-blur-md 
           hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <div class="project-content">
              <div className='text-sky-400 text-[0.8rem] font-bold uppercase tracking-[1px] mb-[10px]'>Web Project</div>
              <h3 className='text-[1.6rem] mb-[15px] text-white'>Weather App</h3>
              <img src="./weather.png" alt="" className='w-full h-[200px] border-2 border-[rgba(229,234,226,0.1)]' />
              <p className='text-slate-400 text-[0.95rem] leading-[1.6] mt-2 mb-5'>This project allows users to search for any
                city and view real-time weather information. The app fetches weather data from the OpenWeather API and displays
                details such as temperature, weather condition, humidity, wind speed, and “feels like” temperature in a clean card
                layout. It also includes animations with Framer Motion and UI components for a smoother user experience. I built
                this project to practice API integration, server actions, form handling, and state management in Next.js, while
                also improving my skills in modern UI design and interactive animations.</p>
              <div className='flex flex-wrap gap-[10px] mb-[25px]'>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                   border-sky-400/20'>HTML</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                   border-sky-400/20'>Tailwind CSS</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                   border-sky-400/20'>TypeScript</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                   border-sky-400/20'>Next.js</span>
              </div>
              <div className='flex gap-[15px]'>
                <a href="https://github.com/Shiv-70/Weather" target="_blank" className='bg-sky-400 text-slate-900 
                   px-[18px] py-2 rounded-md text-[0.85rem] no-underline font-semibold transition duration-300'>GitHub Repo</a>
              </div>
            </div>
          </div>

          <div className='opacity-100 translate-y-0 bg-white/5 border border-white/10 rounded-[20px] p-[30px] transition-all 
           duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden backdrop-blur-md 
           hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <div class="project-content">
              <div className='text-sky-400 text-[0.8rem] font-bold uppercase tracking-[1px] mb-[10px]'>Web Project</div>
              <h3 className='text-[1.6rem] mb-[15px] text-white'>Todo List</h3>
              <img src="./Todo list.png" alt="" className='w-full h-[200px] border-2 border-[rgba(229,234,226,0.1)]' />
              <p className='text-slate-400 text-[0.95rem] leading-[1.6] mt-2 mb-5'>This project allows users to add, edit,
                delete, and mark tasks as completed. Each task is stored with a unique ID, and the app saves all tasks in
                localStorage, so the data remains available even after refreshing the page. Users can also toggle an option to
                show or hide completed tasks for better task management. I built this project to practice React hooks like useState
                and useEffect, state management, handling user input, and working with browser localStorage, while improving my
                ability to build a practical productivity application with interactive UI features.</p>
              <div className='flex flex-wrap gap-[10px] mb-[25px]'>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                   border-sky-400/20'>HTML</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                   border-sky-400/20'>Tailwind CSS</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                   border-sky-400/20'>JavaScript</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                   border-sky-400/20'>React</span>
              </div>
              <div className='flex gap-[15px]'>
                <a href="https://github.com/Shiv-70/TodoList" target="_blank" className='bg-sky-400 text-slate-900 
                   px-[18px] py-2 rounded-md text-[0.85rem] no-underline font-semibold transition duration-300'>GitHub Repo</a>
              </div>
            </div>
          </div>

          <div className='opacity-100 translate-y-0 bg-white/5 border border-white/10 rounded-[20px] p-[30px] transition-all 
           duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden backdrop-blur-md 
           hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <div class="project-content">
              <div className='text-sky-400 text-[0.8rem] font-bold uppercase tracking-[1px] mb-[10px]'>Web Project</div>
              <h3 className='text-[1.6rem] mb-[15px] text-white'>Tic Tac Toe Game</h3>
              <img src="./Tic-tac-toe.png" alt="" className='w-full h-[200px] border-2 border-[rgba(229,234,226,0.1)]' />
              <p className='text-slate-400 text-[0.95rem] leading-[1.6] mt-2 mb-5'>It allows two players to play by taking
                turns placing X and O on a 3×3 grid. The application manages the game state using React hooks, checks for winning
                combinations, and displays the winner or a draw result through a popup overlay. It also highlights the winning
                pattern with a strike line and provides options to reset or start a new game. I built this project to practice
                React state management, component interaction, and game logic implementation, while also improving my understanding
                of event handling and UI updates in a dynamic application.</p>
              <div className='flex flex-wrap gap-[10px] mb-[25px]'>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                 border-sky-400/20'>HTML</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                 border-sky-400/20'>CSS</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                 border-sky-400/20'>JavaScript</span>
                <span className='bg-sky-400/10 text-sky-300 px-3 py-1 rounded-[20px] text-xs font-medium border 
                 border-sky-400/20'>React</span>
              </div>
              <div className='flex gap-[15px]'>
                <a href="https://github.com/Shiv-70/Tic-Tac-Toe-Game" target="_blank" className='bg-sky-400 
                 text-slate-900 px-[18px] py-2 rounded-md text-[0.85rem] no-underline font-semibold transition duration-300'>
                  GitHub Repo</a>
              </div>
            </div>
          </div>
        </div>
      </section>



      <section id="education" className='pt-20 md:px-[10%]'>
        <h2 className='flex justify-center md:text-[2.5rem] text-[1.7rem] font-semibold text-sky-400 md:mb-15'>Academic Background</h2>

        <div className='flex flex-col gap-[25px] max-w-[900px] my-10 mx-auto'>
          <div className='opacity-100 translate-y-0 border border-white/10 border-l-[5px] border-l-sky-400 bg-white/5
           p-[30px] rounded-[20px] flex gap-[25px] items-center backdrop-blur-md transition-transform transition-colors 
           duration-300 ease-in-out hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <div class="edu-info">
              <span class="edu-year block text-sky-400 md:text-[0.85rem] text-[0.7rem] font-bold mb-[5px]">2023 – 2027</span>
              <h3 className='md:text-[1.4rem] text-[1.1rem] text-white mb-[5px]'>Bachelor of Engineering in Information Technology</h3>
              <p class="institute text-slate-300 md:text-[1.1rem] text-[0.8rem] mb-[5px]">Mumbai University</p>
              <div class="grade-badge inline-block bg-sky-400/10 text-sky-400 mt-1 px-[15px] py-[5px] rounded-full font-semibold 
               md:text-[0.9rem] text-[0.8rem] border border-sky-400/20">CGPA: </div>
            </div>
          </div>

          <div className='opacity-100 translate-y-0 border border-white/10 border-l-[5px] border-l-sky-400 bg-white/5
           p-[30px] rounded-[20px] flex gap-[25px] items-center backdrop-blur-md transition-transform transition-colors 
           duration-300 ease-in-out hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <div class="edu-info">
              <span class="edu-year block text-sky-400 md:text-[0.85rem] text-[0.7rem] font-bold mb-[5px]">Completed 2023</span>
              <h3 className='md:text-[1.4rem] text-[1.1rem] text-white mb-[5px]'>Class XII (Higher Secondary)</h3>
              <p class="institute text-slate-300 md:text-[1.1rem] text-[0.8rem] mb-[5px]">Jawahara Navodaya Vidyalaya Sindhudurg (CBSE Board)</p>
              <div class="grade-badge inline-block bg-sky-400/10 text-sky-400 mt-1 px-[15px] py-[5px] rounded-full font-semibold 
               md:text-[0.9rem] text-[0.8rem] border border-sky-400/20">Percentage: 75.2%</div>
            </div>
          </div>

          <div className='opacity-100 translate-y-0 border border-white/10 border-l-[5px] border-l-sky-400 bg-white/5
           p-[30px] rounded-[20px] flex gap-[25px] items-center backdrop-blur-md transition-transform transition-colors 
           duration-300 ease-in-out hover:border-sky-400 hover:bg-[rgba(56,189,248,0.05)]'>
            <div class="edu-info">
              <span class="edu-year block text-sky-400 md:text-[0.85rem] text-[0.7rem] font-bold mb-[5px]">Completed 2021</span>
              <h3 className='md:text-[1.4rem] text-[1.1rem] text-white mb-[5px]'>Class X (Secondary)</h3>
              <p class="institute text-slate-300 md:text-[1.1rem] text-[0.8rem] mb-[5px]">Jawahara Navodaya Vidyalaya Sindhudurg (CBSE Board)</p>
              <div class="grade-badge inline-block bg-sky-400/10 text-sky-400 mt-1 px-[15px] py-[5px] rounded-full font-semibold 
               md:text-[0.9rem] text-[0.8rem] border border-sky-400/20">Percentage: 85.8%</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default App
