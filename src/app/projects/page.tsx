const projects = [
  {
    title: "Asuza Database System",
    description: "Created a database system for Asuza Construction Services.",
    tech: "SSMS, SQL",
  },
  {
    title: "Library System",
    description: "Created a basic library management system.",
    tech: "Flutter, Dart",
  },
  {
    title: "Course Mobile App",
    description: "A course management mobile app for students.",
    tech: "Figma",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div key={proj.title} className="border rounded-lg p-6 shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-2">{proj.title}</h3>
              <p className="mb-2">{proj.description}</p>
              <p className="text-sm mb-4 font-mono">{proj.tech}</p>
              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
