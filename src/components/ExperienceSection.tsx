
import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Hexagon,
} from 'lucide-react';

const experiences = [
  {
    title: "Software Development Engineer – GenAI & Backend Systems",
    company: "Inkpen Labs Pvt. Ltd.",
    location: "Bengaluru, Karnataka",
    period: "Aug 2025 - Present",
    skills: ["Python", "FastAPI", "LangGraph", "RAG", "Vector DBs", "AWS"],
    achievements: [
      "Led a team of 3 engineers building RAG workflows with LangGraph, vector databases, LangSmith, semantic caching, and model routing, supported by RBAC, rate limiting, guardrails, and human-in-the-loop review.",
      "Built stateful, multi-step LangGraph agents with shared state, conditional routing, and tool/function calling to automate complex tasks.",
      "Implemented embedding generation and vector search for semantic retrieval, relevant-context selection, and grounded responses.",
      "Developed Python and FastAPI services exposing AI capabilities through REST APIs and coordinating model and retrieval workflows.",
      "Designed a multi-stage automation platform for audio, video, LRC, and caption generation.",
      "Deployed and operated AWS workloads across EC2, ECS, S3, ECR, Route 53, Secrets Manager, CodePipeline, and CodeBuild; added CloudWatch observability and ECS auto-scaling.",
      "Owned product engineering from first release, helping scale a consumer product to 5M+ downloads and a 4.8-star Google Play rating."
    ]
  },
  {
    title: "Software Development Engineer",
    company: "Superbolt Technologies Pvt. Ltd.",
    location: "Bengaluru, Karnataka",
    period: "Dec 2023 - Jul 2025",
    skills: ["Python", "FastAPI", "AWS", "Agentic AI", "PostgreSQL"],
    achievements: [
      "Built Python and FastAPI backend workflows integrating LLMs, application services, and multi-step task automation.",
      "Implemented agentic orchestration with LLM reasoning, tool/function calling, context management, and conditional execution.",
      "Developed RAG pipelines combining document processing, embeddings, semantic search, and vector database retrieval.",
      "Improved application performance by 43% through CDN integration and modular code optimization, achieving 1.7× faster loading and 31% fewer crashes.",
      "Delivered product enhancements and feature rollouts supporting the company's selection for Shark Tank Season 4."
    ]
  }
];

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="experience" className="py-20" ref={sectionRef}>
      <div className="section-container reveal fade-bottom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-2">Work Experience</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="space-y-8 relative">
          <div className="absolute left-8 top-0 bottom-0 border-l-2 border-dashed border-gray-300 dark:border-gray-700"></div>

          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className={`flex flex-col md:flex-row gap-6 relative ${
                index % 2 === 0 ? 'animate-fade-in-right' : 'animate-fade-in-left'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-none w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center relative z-10">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>

              <Card className="flex-grow card-hover">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                      <p className="text-lg text-accent">{exp.company}</p>
                    </div>
                    <div className="flex items-center mt-2 md:mt-0 text-muted-foreground text-sm">
                      <Calendar className="w-4 h-4 mr-1" /> {exp.period}
                    </div>
                  </div>

                  <div className="flex items-center mb-4 text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4 mr-1" /> {exp.location}
                  </div>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <Badge key={i} variant="secondary">{skill}</Badge>
                    ))}
                  </div>

                  <ul className="space-y-2 text-muted-foreground">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start">
                        <Hexagon fill='rgb(50,50,50,0.5)' className="w-4 h-4 mr-4 flex-shrink-0 mt-1" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
