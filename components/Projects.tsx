'use client'

import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with cart, checkout, payment integration, and admin dashboard.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'bg-blue-500',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates, drag-and-drop, and team features.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'bg-green-500',
  },
  {
    title: 'AI Content Generator',
    description: 'An AI-powered writing assistant that helps create blog posts, social media content, and more.',
    tags: ['Python', 'FastAPI', 'OpenAI', 'React'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'bg-purple-500',
  },
  {
    title: 'Finance Dashboard',
    description: 'Personal finance tracker with data visualization, budget planning, and expense categorization.',
    tags: ['Next.js', 'D3.js', 'Prisma', 'Tailwind'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'bg-orange-500',
  },
  {
    title: 'Social Media Analytics',
    description: 'Analytics platform for tracking social media performance across multiple platforms.',
    tags: ['React', 'GraphQL', 'Redis', 'Docker'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'bg-pink-500',
  },
  {
    title: 'Weather Application',
    description: 'Real-time weather app with location-based forecasts, radar maps, and severe weather alerts.',
    tags: ['React Native', 'TypeScript', 'Weather API'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'bg-cyan-500',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured <span className="text-primary-600">Projects</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A selection of projects I've worked on. Each one represents a unique challenge
            and creative solution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold opacity-50">
                    {project.title[0]}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gray-600 hover:text-primary-600 transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gray-600 hover:text-primary-600 transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
