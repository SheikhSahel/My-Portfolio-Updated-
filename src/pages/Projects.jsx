import { FaGithub, FaExternalLinkAlt,FaEye } from 'react-icons/fa'

const projects = [
  {
    title: 'Hotel Bulgari - Luxury Hotel Website',
    description:
      'A modern and elegant hotel booking website featuring smooth animations, responsive design, and an intuitive user interface for luxury accommodations.',
    tech: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Design',
    ],
    github: 'https://github.com/SheikhSahel/Hotel-Bulgari',
    live: 'https://hotelbulgari.netlify.app',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
  },
  {
    title: 'ZoomFind - Search & Discovery Platform',
    description:
      'An intuitive search and discovery platform built with JavaScript, featuring advanced filtering, smooth animations, and a modern user interface for seamless browsing experience.',
    tech: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Responsive Design',
    ],
    github: 'https://github.com/SheikhSahel/ZoomFind',
    live: 'https://zoomfind.netlify.app',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=600&fit=crop',
  },
  {
    title: 'Gemini Clone - AI Chat Interface',
    description:
      'A clone of Google Gemini AI with a clean interface, featuring real-time chat interactions, prompt suggestions, and responsive design for an engaging user experience.',
    tech: [
      'React.js',
      'JavaScript',
      'CSS3',
      'Vite',
      'API Integration',
    ],
    github: 'https://github.com/SheikhSahel/Gemini-Clone',
    live: 'https://geminis-clone.netlify.app',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
  },
  {
    title: 'BD Martyrs 24 - Memorial Platform',
    description:
      'A tribute platform commemorating the martyrs of Bangladesh, featuring an interactive interface, responsive design, and meaningful content presentation.',
    tech: [
      'JavaScript',
      'React.js',
      'Tailwind CSS',
      'Responsive Design',
    ],
    github: 'https://github.com/SheikhSahel/BD-Martyrs-24',
    live: 'https://bd-martyrs24.netlify.app',
    image: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&h=600&fit=crop',
  },
]

export default function Projects() {
  return (
    <div className=" px-8 pb-8 " data-aos="fade-up" data-aos-delay="100">
      <h3 className="text-2xl font-semibold text-white mb-6">Projects</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="rounded-lg border border-white/20 bg-white/5 overflow-hidden"
          >
            {/* Image Section */}
            <div className="relative group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-3xl p-3 rounded-full bg-[#4BB8FF] hover:bg-[#3aa0e0] transition"
                >
                  <FaEye />
                </a>
              </div>
            </div>

            {/* Text Info Section */}
            <div className="p-4">
              <h4 className="text-lg font-semibold text-[#4BB8FF] mb-2">
                {project.title}
              </h4>
              <p className="text-white/80 mb-3">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-3">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 bg-white/10 rounded text-white/70 border border-white/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* GitHub + Live Links */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#4BB8FF] flex items-center gap-1"
                >
                  <FaGithub /> Code
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#4BB8FF] flex items-center gap-1"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
