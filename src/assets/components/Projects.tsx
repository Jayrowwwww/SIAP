import { ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';

import image1 from '@/assets/_imgs/projects_cards/Component14.png?url';
import image2 from '@/assets/_imgs/projects_cards/Component15.png?url';
import image3 from '@/assets/_imgs/projects_cards/proj_img2.png?url';
import image4 from '@/assets/_imgs/projects_cards/project_img.png?url';
import image5 from '@/assets/_imgs/projects_cards/A4.png?url';
import image6 from '@/assets/_imgs/projects_cards/InfographSIAP.png?url';



const Projects = () => {
  const projects = [
    {
      title: 'Barangay Online Portal',
      description: 'A comprehensive digital portal for barangay services, documentation, and community management.',
      image: image1,
      tags: ['React', 'TypeScript', 'Figma', 'Tailwind CSS'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Car Rental Online System',
      description: 'A full-featured online shopping platform with real-time inventory, payment integration, and admin dashboard.',
      image: image2,
      tags: ['React', 'Node.js', 'MySQL', 'Figma'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Online Booking Management System',
      description: 'A user-friendly platform for managing bookings, schedules, and customer interactions efficiently.',
      image: image3,
      tags: ['React', 'TypeScript', 'MySQL', 'FIGMA'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'E-Clinic Website',
      description: 'A modern e-clinic website with appointment scheduling, doctor profiles, and patient management features.',
      image: image4,
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Infographic 1',
      description: 'Created by a dedicated team as part of a collaborative project to design informative infographics.',
      image: image5,
      tags: ['Carl Joseph Sumagang', 'James Ian Escabas', 'Jerreh Romer Salera', 'Michelle Boctot', 'Miguel Carillo', 'Nancy Faye Tajanlangit', 'Ralph James Brigoli', 'Renan Baguio', 'Tommy Jr. Candia'],
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Infographic 2',
      description: 'Created by a dedicated team as part of a collaborative project to design informative infographics.',
      image: image6,
      tags: ['Dixon Espinosa', 'James Ian Escabas', 'Jerreh Romer Salera', 'John Paul Gianan', 'Sophia Karylle Chavez', 'Michelle Boctot', 'Renan Baguio', 'Sergs Rebleza', 'Shaymae Sumagang', 'Tommy Jr. Candia'],
      liveUrl: '#',
      githubUrl: '#',
    }
  ];

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">My Work</p>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="glass-card overflow-hidden group hover-lift"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-blue-500/20 flex items-center justify-center text-6xl overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button variant="ghost" size="sm" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
