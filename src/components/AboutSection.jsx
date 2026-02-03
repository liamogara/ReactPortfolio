import { Briefcase, Code, Database } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Computer Science Student</h3>

            <p className="text-muted-foreground">
              I’m currently a senior pursuing a Bachelors of Science in Computer
              Science at the University of Minnesota Twin Cities, with hands-on
              experience building web apps, REST APIs, and internal tools.
            </p>

            <p className="text-muted-foreground">
              I enjoy full-stack development, debugging tricky issues, and
              learning new tools along the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="primary-button">
                {" "}
                Contact Me
              </a>
              <a
                href="..\files\Liam_OGara_Resume.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                download="LiamOGaraResume"
              >
                {" "}
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    {" "}
                    Backend Development
                  </h4>
                  <p className="text-muted-foreground">
                    Developing web applications, RESTful APIs, and other useful
                    tools.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Database className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Managing Data</h4>
                  <p className="text-muted-foreground">
                    Experience using databases like PostgreSQL, MSSQL, MySQL,
                    and MongoDB for persistent data storage.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    {" "}
                    Software Engineering
                  </h4>
                  <p className="text-muted-foreground">
                    Gained hands-on software development experience working as a
                    co-op in an agile environment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
