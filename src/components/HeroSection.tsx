
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThreeBackground from './ThreeBackground';
import '../index.css';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-16">
      <ThreeBackground />
      
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-8 animate-fade-in">
            <div className="space-y-2">
              <p className="text-accent font-medium">Hi, I'm</p>
              <h1 className="text-4xl md:text-6xl font-bold font-heading">
                Apurba Nath
              </h1>
              <h2 className="text-2xl md:text-4xl font-semibold text-muted-foreground">
                Founding AI Engineer <span className="gradient-text">& Backend Developer</span>
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-2xl">
              I build LLM-powered applications and agentic systems, from reliable Python APIs and RAG workflows to production cloud deployments. Currently building GenAI and backend systems at <span className="font-medium text-foreground">Inkpen Labs</span>.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="https://drive.google.com/drive/folders/1tIUcNoGh80iIMRqtwtbI3ylg2C5xTbTO" target="_blank" rel="noopener noreferrer">
                  View Resume
                </a>
              </Button>
            </div>
            
            <div className="flex items-center space-x-5 pt-2">
              <a 
                href="https://github.com/r-guy" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-500 hover:text-accent transform-gpu origin-center hover:rotate-45 transition-all duration-700"
              >
                <Github size={22} />
              </a>
              <a 
                href="https://www.linkedin.com/in/apurba-nath-613936200/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-500 hover:text-accent transform-gpu origin-center hover:rotate-45 transition-all duration-700"
              >
                <Linkedin size={22} />
              </a>
              <a 
                href="mailto:apurba64880@gmail.com" 
                aria-label="Email"
                className="text-gray-500 hover:text-accent transform-gpu origin-center hover:rotate-45 transition-all duration-700"
              >
                <Mail size={22} />
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center max-w-md animate-fade-in-left">
            <div className="relative h-64 w-64 group [perspective:1000px] md:h-80 md:w-80">
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 p-[2px] animate-gradient-x transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <img
                    src="/images/my_ghibli_pic_at_searshore.png"
                    alt="Apurba Nath"
                    className="h-full w-full object-cover object-top [backface-visibility:hidden]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-accent transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
