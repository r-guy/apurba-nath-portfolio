
import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const AboutSection = () => {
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
    <section id="about" className="py-20 bg-secondary/50 dark:bg-gray-900" ref={sectionRef}>
      <div className="section-container reveal fade-bottom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-2">About Me</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="card-hover">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">My Journey</h3>
              <p className="text-muted-foreground mb-4">
                I'm a Founding AI Engineer focused on LLM-powered applications and agentic systems. My work spans Python backend development, workflow automation, API integration, and AWS infrastructure.
              </p>
              <p className="text-muted-foreground">
                I enjoy designing reliable services and multi-step workflows—from retrieval-augmented generation and tool-using agents to scalable deployments. I'm especially interested in production-grade GenAI systems, RAG pipelines, and robust agent orchestration.
              </p>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Education</h3>
              <div className="mb-4">
                <h4 className="font-medium">Bachelor of Technology, Computer Science and Engineering</h4>
                <p className="text-muted-foreground">Indian Institute of Information Technology, Kalyani</p>
                <p className="text-sm text-muted-foreground">Nov 2020 - May 2024</p>
                <p className="text-sm text-muted-foreground">Nov 2020 - May 2024 · CGPA: 8.7/10</p>
              </div>

              <div>
                <h4 className="font-medium">Achievements</h4>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1 mt-2">
                  <li>Led a team of 3 engineers developing RAG workflows and agentic systems.</li>
                  <li>Helped scale a consumer product to 5M+ downloads and contribute to a 4.8-star Google Play rating.</li>
                  <li>Improved application performance by 43%, with 1.7× faster loading and 31% fewer crashes.</li>
                  <li>Solved 400+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
