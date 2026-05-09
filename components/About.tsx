'use client'

import { Code2, Database, Palette, Server } from 'lucide-react'

const skills = [
  {
    icon: Code2,
    title: 'Frontend',
    description: 'React, Next.js, TypeScript, Tailwind CSS, HTML5/CSS3',
  },
  {
    icon: Server,
    title: 'Backend',
    description: 'Node.js, Express, Python, REST APIs, GraphQL',
  },
  {
    icon: Database,
    title: 'Database',
    description: 'PostgreSQL, MongoDB, Redis, Prisma, SQL',
  },
  {
    icon: Palette,
    title: 'Design',
    description: 'Figma, UI/UX, Responsive Design, Accessibility',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: About Text */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              About <span className="text-primary-600">Me</span>
            </h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                I'm a passionate full-stack developer with over 5 years of experience
                building digital products. I love turning complex problems into simple,
                beautiful, and intuitive solutions.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with the
                developer community.
              </p>
              <p>
                My goal is to create software that not only works flawlessly but also
                delivers exceptional user experiences.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-primary-600">5+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-primary-600">50+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-primary-600">30+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-primary-600">100%</div>
                <div className="text-gray-600">Commitment</div>
              </div>
            </div>
          </div>

          {/* Right: Skills */}
          <div className="grid sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.title}
                className="p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <skill.icon className="text-primary-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {skill.title}
                </h3>
                <p className="text-gray-600 text-sm">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
