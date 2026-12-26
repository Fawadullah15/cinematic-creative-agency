import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Instagram, Linkedin, Youtube, Facebook, ArrowUp } from 'lucide-react';
import founderImage from '../assets/founder.png';



export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribe:', email);
    setEmail('');
  };

  const projects = [
    {
      year: '2024',
      category: '3D // Commercial // Mixed Media',
      image: 'https://images.unsplash.com/photo-1632670535530-aaf6e90042ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBmaWxtJTIwcHJvZHVjdGlvbiUyMGRhcmt8ZW58MXx8fHwxNzcxMDQzMTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Midnight Vision',
      description: 'A cinematic journey through shadow and light'
    },
    {
      year: '2024',
      category: 'Digital Campaign // Live Action',
      image: 'https://images.unsplash.com/photo-1735216259891-cdb1d862af52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHZpZGVvJTIwcHJvZHVjdGlvbiUyMGNhbWVyYXxlbnwxfHx8fDE3NzEwODcxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Digital Pulse',
      description: 'Capturing raw emotion through the lens'
    },
    {
      year: '2023',
      category: 'Brand Identity // Motion',
      image: 'https://images.unsplash.com/photo-1764258559782-157578ff85ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3Rpb24lMjBncmFwaGljcyUyMGRlc2lnbiUyMGRhcmt8ZW58MXx8fHwxNzcxMDg3MTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Ethereal Movement',
      description: 'Where design meets motion in perfect harmony'
    }
  ];

  const fullWidthProjects = [
    {
      image: 'https://images.unsplash.com/photo-1759563874667-73fd773d33d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwZGVzaWduJTIwbHV4dXJ5fGVufDF8fHx8MTc3MTA4NzE2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Luxury Reimagined',
      description: 'Brand identity for contemporary luxury brands seeking timeless elegance'
    },
    {
      image: 'https://images.unsplash.com/photo-1764664035163-f8f29058e557?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwY29udGVudCUyMGNyZWF0aW9uJTIwc3R1ZGlvfGVufDF8fHx8MTc3MTA4NzE2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Digital Narratives',
      description: 'Content creation that connects with audiences on a deeper level'
    },
    {
      image: 'https://images.unsplash.com/photo-1744686959591-eaaec00c999c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwZWRpdGluZyUyMHBvc3QlMjBwcm9kdWN0aW9ufGVufDF8fHx8MTc3MTA4NzE2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Post Production Excellence',
      description: 'Crafting perfection in every frame through meticulous editing'
    }
  ];

  const skills = [
    'Creative Direction',
    'Motion Design',
    'Film Production',
    'Brand Design',
    'Post Production',
    'Illustration',
    'Art Direction',
    '2D/3D Animation',
    'Digital Content'
  ];

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white scroll-smooth">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#1a1a1a] shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 py-6 flex justify-between items-center">
          <div className="text-xl tracking-tight">Fawadullah Studio</div>
          <nav className="flex gap-8">
            {['About', 'Studio', 'Works', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group"
              >
                <span className="text-sm tracking-wider">{item}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1a1a]/50 to-[#1a1a1a] pointer-events-none"></div>
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        ></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center max-w-6xl px-6 relative z-10"
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            We craft visual stories
            <br />
            that move people.
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            A creative video and digital studio where imagination meets precision.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-gray-400 animate-bounce" />
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section id="about" className="container mx-auto px-6 lg:px-12 py-32">
        <div className="max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-12"
          >
            My Philosophy
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-12 max-w-3xl"
          >
            I believe design is intention. Every frame, every pixel, every motion carries
            meaning. Imagination powered by precision creates experiences that connect and
            inspire.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="border border-white px-8 py-4 hover:bg-white hover:text-[#1a1a1a] transition-all duration-300"
          >
            More about us
          </motion.button>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="container mx-auto px-6 lg:px-12 py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold mb-20"
        >
          Highlights
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <h3 className="text-3xl font-bold">{project.title}</h3>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-gray-400">{project.year}</div>
                <div className="text-sm tracking-wider text-gray-500 uppercase">
                  {project.category}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Selected Works Section */}
      <section id="works" className="container mx-auto px-6 lg:px-12 py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold mb-20"
        >
          Selected Works
        </motion.h2>
        <div className="space-y-32">
          {fullWidthProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="relative overflow-hidden aspect-[21/9] mb-8 group cursor-pointer">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="max-w-4xl">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">{project.name}</h3>
                <p className="text-xl text-gray-400">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Skills Section */}
      <section id="studio" className="container mx-auto px-6 lg:px-12 py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold mb-12"
        >
          Core Skills
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-300 mb-20 max-w-3xl"
        >
          We adopt a focused creative approach, investing energy where we create real impact
          for our clients.
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-3xl md:text-4xl font-light text-gray-300 hover:text-white transition-colors duration-300"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Clients Section */}
      <section className="container mx-auto px-6 lg:px-12 py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold mb-20"
        >
          Our Clients
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12">
          {[...Array(12)].map((_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="aspect-square bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors duration-300 cursor-pointer"
            >
              <div className="text-4xl text-gray-600 hover:text-white transition-colors duration-300">
                ◆
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Founder Section */}
      <section className="container mx-auto px-6 lg:px-12 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden aspect-[3/4]"
          >
            <img
              src={founderImage}
              alt="Fawad Imraj"
              className="w-full h-full object-cover grayscale"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-bold">Fawad Imraj</h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              Creative director and founder of Fawadullah Studio. Based in Lundkhwar, Mardan,
              Pakistan, I build meaningful visual and digital experiences that bridge
              imagination and precision. With a passion for storytelling through motion,
              design, and film, I help brands discover their unique voice in the digital
              landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-6 lg:px-12 py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-16"
        >
          CONNECT WITH US...
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <div className="text-sm text-gray-400 mb-2 uppercase tracking-wider">
                Primary
              </div>
              <a
                href="mailto:info@fawadullah9911@gmail.com"
                className="text-2xl hover:text-gray-400 transition-colors duration-300"
              >
                info@fawadullah9911@gmail.com
              </a>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-2 uppercase tracking-wider">
                Join the team
              </div>
              <a
                href="mailto:job@fawadullah9911@gmail.com"
                className="text-2xl hover:text-gray-400 transition-colors duration-300"
              >
                job@fawadullah9911@gmail.com
              </a>
            </div>
            <div className="pt-8">
              <div className="text-sm text-gray-400 mb-2 uppercase tracking-wider">
                Location
              </div>
              <div className="text-xl text-gray-300 mb-1">
                My home. Come find me if you can.
              </div>
              <div className="text-xl">Lundkhwar, Mardan, Pakistan</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-3xl font-bold mb-8">Stay in the loop.</h3>
            <form onSubmit={handleSubscribe} className="flex gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your email@"
                className="flex-1 bg-transparent border border-white px-6 py-4 focus:outline-none focus:border-gray-400 transition-colors duration-300"
                required
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-[#1a1a1a] hover:bg-gray-200 transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800">
        <div className="container mx-auto px-6 lg:px-12 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex gap-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition-colors duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://behance.net"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition-colors duration-300"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
                </svg>
              </a>
              <a
                href="https://vimeo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition-colors duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <button
              onClick={scrollToTop}
              className="text-sm hover:text-gray-400 transition-colors duration-300 flex items-center gap-2"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-8 text-center text-sm text-gray-500">
            © Fawadullah Studio
          </div>
        </div>
      </footer>
    </div>
  );
}
