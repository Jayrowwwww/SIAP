import { Code2, Palette, Rocket } from 'lucide-react';
import Profile from '../_imgs/profile/about_profile.png';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code that stands the test of time.',
    },
    {
      icon: Palette,
      title: 'Creative Design',
      description: 'Crafting visually stunning interfaces that delight users and drive engagement.',
    },
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description: 'Delivering high-quality projects on time with agile methodologies.',
    },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">Get To Know</p>
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden glass-card p-2">
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary/20 to-blue-500/20 flex items-center justify-center p-2">
                  <img className='h-full w-full' src={Profile} alt="About Me Profile" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/30 rounded-full blur-2xl" />
            </div>

            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate Front End Developer with over 2 years of experience in creating 
                digital solutions that combine functionality with aesthetic excellence. My journey 
                in tech started with a curiosity for how things work, and has evolved into a 
                deep expertise in modern web technologies.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me exploring new design trends, contributing to 
                open-source projects, or mentoring aspiring developers. I believe in continuous 
                learning and pushing the boundaries of what's possible in web development.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="glass-card p-4 text-center hover-lift"
                  >
                    <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
