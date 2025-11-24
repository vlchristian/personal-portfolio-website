const skills = [
  { name: "Next.js", level: 85 },
  { name: "T-SQL", level: 90 },
  { name: "Flutter / Dart", level: 95 },
  { name: "Figma", level: 90 },
  { name: "Python", level: 80 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-100 dark:bg-gray-900 rounded-lg">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-8 text-center">Skills</h2>
        <div className="space-y-6">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-300 rounded h-3 dark:bg-gray-700">
                <div
                  className="bg-blue-500 h-3 rounded"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}