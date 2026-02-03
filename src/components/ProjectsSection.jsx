import { ArrowRight, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Habit Scheduler",
    description:
      "Habit Scheduler is a full-stack habit scheduling application that generates weekly schedules based on user-defined constraints.",
    image: "/projects/Habit-Scheduler.png",
    tags: ["C#", "Angular", "Tailwind CSS", "ASP.NET", "TypeScript", "PostgreSQL", "Docker"],
    url: "https://habit-scheduler.netlify.app/",
  },
  {
    id: 2,
    title: "ReadSynch",
    description:
      "ReadSynch is a full-stack web application that allows users to track books they've read, view detailed book information, log progress, leave ratings, and manage personal reading lists. The app integrates with the Google Books API to search and add books to a user’s library.",
    image: "/projects/readSynch.png",
    tags: ["C#", "ASP.NET", "JavaScript", "PostgreSQL"],
    url: "https://github.com/liamogara/ReadSynch",
  },
  {
    id: 3,
    title: "Pokémon Image Classification",
    description:
      "Created a VGG-inspired CNN from scratch to classify the first 150 Pokémon at  72.5% accuracy",
    image: "/projects/pokemonClassification.png",
    tags: ["Python", "PyTorch", "Scikit-learn"],
    url: "https://www.kaggle.com/code/liogara/pokemon-cnn",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-2-2xl mx-auto">
          {" "}
          Here are some recent projects I've worked on that highlight some of my
          skills!
        </p>

        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >


                <h3 className="text-xl font-semibold mt-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {" "}
                  {project.description}
                </p>

                <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, key) => (
                    <span key={key} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col justify-between items-center">
                  <h4 className="font-medium mb-4">Link:</h4>
                  <div className="flex space-x-3">
                    <a
                      href={project.url}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      {project.url}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a className="primary-button w-fit flex items-center mx-auto gap-2" target="_blank" href="https://github.com/liamogara">
            {" "}
            My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
