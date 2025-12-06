const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', level: 60 },
        { name: 'TypeScript', level: 37 },
        { name: 'Next.js', level: 10 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'HTML', level: 100 },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 10 },
        { name: 'Python', level: 20 },
        { name: 'PostgreSQL', level: 5 },
        { name: 'MongoDB', level: 5 },
        { name: 'Java', level: 75 },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', level: 50 },
        { name: 'Docker', level: 10 },
        { name: 'AWS', level: 40 },
        { name: 'Figma', level: 95 },
        { name: 'CI/CD', level: 10 },
      ],
    },
  ];

  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">What I Know</p>
            <h2 className="text-3xl md:text-4xl font-bold">Technical Skills</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="glass-card p-6 hover-lift"
              >
                <h3 className="text-xl font-semibold mb-6 gradient-text">{category.title}</h3>
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${skill.level}%`,
                            background: 'linear-gradient(90deg, hsl(187 100% 50%) 0%, hsl(220 100% 60%) 100%)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
