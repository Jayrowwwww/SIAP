import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Service Crew',
      company: 'Golden Arches Development Corporation',
      period: '2025 - Present',
      description: 'These experiences translate well to front-end development like understanding user needs, creating smooth and intuitive interactions, and maintaining consistency and quality. Just like ensuring customers have a great experience in the restaurant, I aim to build clean, responsive, and user-friendly interfaces that make every interaction feel effortless.',
      highlights: [],
    }
  ];

  return (
    <section id="experience" className="section-padding">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">My Journey</p>
            <h2 className="text-3xl md:text-4xl font-bold">Work Experience</h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative mb-12 md:mb-16 ${
                  index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'
                }`}
              >
                <div
                  className={`glass-card p-6 ml-8 md:ml-0 ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  } hover-lift`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background animate-pulse-glow" />

                  <div className="flex items-start gap-4">
                    <div className="hidden md:flex w-12 h-12 rounded-lg bg-primary/10 items-center justify-center flex-shrink-0">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <span className="text-primary text-sm font-medium">{exp.period}</span>
                      <h3 className="text-xl font-semibold mt-1">{exp.title}</h3>
                      <p className="text-muted-foreground text-sm mb-3">{exp.company}</p>
                      <p className="text-muted-foreground text-sm mb-4">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.highlights.map((highlight, hIndex) => (
                          <span
                            key={hIndex}
                            className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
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

export default Experience;
