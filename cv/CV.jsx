import {
  Briefcase,
  Github,
  Globe,
  GraduationCap,
  Languages as LangIcon,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";
const furkanImage = "/furkan.jpg";

const data = {
  name: "Furkan Ozturk",
  role: "Software Developer",
  location: "Istanbul, Turkey",
  email: "furkanozturrk@gmail.com",
  phone: "0538 582 3151",
  phoneHref: "+905385823151",
  links: [
    {
      label: "furkanozturrk.github.io",
      url: "https://furkanozturrk.github.io/",
      type: "website",
    },
    {
      label: "linkedin.com/in/furkanozturrk/",
      url: "https://www.linkedin.com/in/furkanozturrk/",
      type: "linkedin",
    },
    {
      label: "github.com/furkanozturrk",
      url: "https://github.com/furkanozturrk",
      type: "github",
    },
  ],
  experience: [
    {
      title: "Software Developer",
      company: "Enka Motorlu Araclar",
      city: "Istanbul",
      period: "January 2025 - Present",
      bullets: [],
    },
    {
      title: "Software Developer",
      company: "Surat Kargo",
      city: "Istanbul",
      period: "September 2022 - January 2025",
      paragraph:
        "I work as a software development specialist (Full-Stack) in the team that manages and develops high-traffic systems such as Surat Kargo. We use .NET Core, .NET Framework (MVC), Redis, MSSQL, Entity Framework, REST, SOAP, AJAX and the Repository Design Pattern. I also gained experience with design patterns and Docker.",
    },
    {
      title: "Software Support Specialist",
      company: "QNB Finansbank",
      city: "Istanbul",
      period: "February 2020 - July 2021",
      bullets: [],
    },
    {
      title: "Intern Engineer",
      company: "Vakifbank Genel Mudurlugu",
      city: "Istanbul",
      period: "October 2019 - January 2020",
      bullets: [],
    },
    {
      title: "IT Intern",
      company: "Bahcelievler Belediyesi",
      city: "Istanbul",
      period: "September 2013 - June 2014",
      bullets: [],
    },
  ],
  education: [
    {
      school: "Nisantasi University",
      degree: "Computer Engineering",
      country: "Turkey",
      period: "2017 - 2020",
      scholarship: "75% Scholarship",
    },
    {
      school: "Istanbul Kultur University",
      degree: "Computer Programming",
      country: "Turkey",
      period: "2014 - 2016",
      scholarship: "Full Scholarship",
    },
    {
      school: "Bakirkoy Anatolian Trade Vocational High School",
      degree: "Information Technologies / Database Programming",
      country: "Turkey",
      period: "2009 - 2014",
    },
  ],
  skills: [
    "Microsoft SQL Server",
    "PostgreSQL",
    "MongoDB",
    "C#",
    ".NET Framework (MVC, Web Forms)",
    "ASP.NET Core (MVC, Web API)",
    "Entity Framework / EF Core",
    "LINQ",
    "Dapper",
     "JavaScript",
    "RESTful APIs, SOAP",
    "JWT Authentication",
    "Redis",
    "RabbitMQ",
    "Elasticsearch",
    "SignalR",
    "Docker",
    "React",
    "TypeScript",
    "HTML, CSS",
    "Swagger / OpenAPI",
    "SOLID, Design Patterns",
    "Microsoft Azure",
    "Clean Architecture, CQRS",
    "Git, TFS, GitHub",
  ],
  languages: [{ name: "English", label: "Professional working" }],
};

function SectionCard({ title, icon, children, className = "" }) {
  return (
    <section className={`section-card ${className}`}>
      <div className="section-title">
        <span className="section-icon">{icon}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function SocialLink({ type, url, label }) {
  const Icon = type === "linkedin" ? Linkedin : type === "github" ? Github : Globe;

  return (
    <a href={url} target="_blank" rel="noreferrer" className="social-link">
      <Icon size={15} strokeWidth={2} />
      <span>{label}</span>
    </a>
  );
}

function SkillChip({ skill }) {
  return <span className="skill-chip">{skill}</span>;
}

function ExperienceCard({ item }) {
  return (
    <article className="item-card experience-card">
      <div className="item-header">
        <div>
          <h3>
            {item.title} - {item.company}
          </h3>
          <p className="item-city">{item.city}</p>
        </div>
        <span className="item-period">{item.period}</span>
      </div>

      {item.paragraph ? <p className="item-text">{item.paragraph}</p> : null}
      {item.bullets?.length ? (
        <ul className="item-list">
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

function EducationCard({ item }) {
  return (
    <article className="item-card education-card">
      <h3>{item.school}</h3>
      <p>{item.degree}</p>
      {item.scholarship ? <p>{item.scholarship}</p> : null}
      <p>{item.country}</p>
      <p>{item.period}</p>
    </article>
  );
}

export default function App() {
  return (
    <div className="page-shell">
      <div className="cv-sheet">
        <header className="hero">
          <div className="hero-main">
            <div className="hero-copy">
              <h1>{data.name}</h1>
              <p className="hero-role">{data.role}</p>

              <div className="hero-meta">
                <span>
                  <MapPin size={14} />
                  {data.location}
                </span>
                <a href={`mailto:${data.email}`}>
                  <Mail size={14} />
                  {data.email}
                </a>
                <a href={`tel:${data.phoneHref}`}>
                  <Phone size={14} />
                  {data.phone}
                </a>
              </div>

              <div className="hero-links">
                {data.links.map((link) => (
                  <SocialLink key={link.url} {...link} />
                ))}
              </div>
            </div>

            <div className="hero-photo-frame">
              <img src={furkanImage} alt="Furkan Ozturk" className="hero-photo" />
            </div>
          </div>
        </header>

        <div className="content-grid">
          <main className="main-column">
            <SectionCard title="Experience" icon={<Briefcase size={16} />}>
              <div className="stack">
                {data.experience.map((item) => (
                  <ExperienceCard key={`${item.company}-${item.period}`} item={item} />
                ))}
              </div>
            </SectionCard>
          </main>

          <aside className="side-column">
            <SectionCard title="Skills" icon={<Wrench size={16} />}>
              <div className="skill-list">
                {data.skills.map((skill) => (
                  <SkillChip key={skill} skill={skill} />
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Languages" icon={<LangIcon size={16} />}>
              <div className="language-list">
                {data.languages.map((language) => (
                  <div key={language.name} className="language-row">
                    <span>{language.name}</span>
                    <span>{language.label}</span>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Education" icon={<GraduationCap size={16} />}>
              <div className="stack stack-tight">
                {data.education.map((item) => (
                  <EducationCard key={`${item.school}-${item.period}`} item={item} />
                ))}
              </div>
            </SectionCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
