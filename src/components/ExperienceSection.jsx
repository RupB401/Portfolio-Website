import { Calendar, MapPin, Award, Users } from "lucide-react";

const experiences = [
  {
    id: 1,
    title: "Higher Secondary Education(10th- 12th Grade",
    organization: "Prabharani Public School",
    Passed: "2019 (10th) - 2021 (12th)",
    location: "Berhampore, Murshidabad, West Bengal",
    type: "Leadership",
    description:
      "Leading a team of 5 developers to create the club's official and manage technical workshops for fellow students.",
    achievements: [
      "Organized 3 coding workshops with 50+ attendees",
      "Developed club website using React and Tailwind CSS",
      "Mentored junior members in web development",
    ],
    icon: Users,
    color: "text-blue-500",
  },
  {
    id: 2,
    title: "Hackathon Participant",
    organization: "TechFest 2024",
    period: "Mar 2024",
    location: "University Auditorium",
    type: "Competition",
    description:
      "Participated in 24-hour hackathon focusing on sustainable technology solutions.",
    achievements: [
      "Built an eco-friendly transportation app",
      "Secured 3rd place out of 40+ teams",
      "Collaborated with cross-functional team",
    ],
    icon: Award,
    color: "text-green-500",
  },
  {
    id: 3,
    title: "Event Coordinator",
    organization: "Coding Society",
    period: "Jan 2024 - Aug 2024",
    location: "University Campus",
    type: "Volunteer",
    description:
      "Coordinated technical events and programming competitions for the university coding society.",
    achievements: [
      "Organized 5 programming contests",
      "Managed event logistics for 100+ participants",
      "Increased club membership by 40%",
    ],
    icon: Calendar,
    color: "text-purple-500",
  },
  {
    id: 4,
    title: "Open Source Contributor",
    organization: "GitHub Community",
    period: "Dec 2023 - Present",
    location: "Remote",
    type: "Contribution",
    description:
      "Contributing to open source projects and participating in community discussions.",
    achievements: [
      "Contributed to 3 open source projects",
      "Fixed 10+ bugs and added new features",
      "Active in developer community forums",
    ],
    icon: Award,
    color: "text-orange-500",
  },
];

const typeColors = {
  Leadership: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Competition:
    "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Volunteer:
    "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  Contribution:
    "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
};

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Experience</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-primary/20"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-3 h-3 bg-primary rounded-full border-4 border-background z-10"></div>

                {/* Content */}
                <div className="flex-1 ml-12 md:ml-0 md:w-1/2">
                  <div className="gradient-border p-6 card-hover">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`p-3 rounded-full bg-primary/10`}>
                        <exp.icon className={`h-6 w-6 ${exp.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="text-xl font-semibold">{exp.title}</h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              typeColors[exp.type]
                            }`}
                          >
                            {exp.type}
                          </span>
                        </div>
                        <h4 className="text-lg text-primary font-medium">
                          {exp.organization}
                        </h4>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">
                      {exp.description}
                    </p>

                    <div className="space-y-2">
                      <h5 className="font-semibold text-sm">
                        Key Achievements:
                      </h5>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <span className="text-primary mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
