import type { Resume } from '@/types';
import { Mail, Phone, MapPin } from 'lucide-react';

interface ResumePreviewProps {
  resume: Resume;
}

const formatDate = (dateString: string) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

// Minimal Template
const MinimalTemplate = ({ resume }: { resume: Resume }) => {
  const { personalInfo, experience, education, skills, projects } = resume;
  return (
    <div className="bg-white text-gray-900 p-8 min-h-[297mm] w-[210mm] mx-auto shadow-2xl">
      {/* Header */}
      <header className="border-b-2 border-gray-900 pb-6 mb-6">
        <h1 className="text-4xl font-bold uppercase tracking-wide">{personalInfo.name || 'Your Name'}</h1>
        <p className="text-lg text-gray-600 mt-1">{personalInfo.title || 'Job Title'}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4" /> {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4" /> {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" /> {personalInfo.location}
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-3">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{exp.jobTitle}</h3>
                    <p className="text-sm text-gray-600">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-2 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-3">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.school}</h3>
                  <p className="text-sm text-gray-600">{edu.degree} in {edu.field}</p>
                </div>
                <span className="text-sm text-gray-500">
                  {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-3">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="text-sm text-gray-700">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-3">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                {proj.link && (
                  <a href={proj.link} className="text-sm text-blue-600 hover:underline">
                    {proj.link}
                  </a>
                )}
                <p className="text-sm text-gray-700 mt-1">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

// Modern Template
const ModernTemplate = ({ resume }: { resume: Resume }) => {
  const { personalInfo, experience, education, skills, projects } = resume;
  return (
    <div className="bg-white text-gray-900 min-h-[297mm] w-[210mm] mx-auto shadow-2xl flex">
      {/* Sidebar */}
      <div className="w-1/3 bg-indigo-900 text-white p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{personalInfo.name || 'Your Name'}</h1>
          <p className="text-indigo-200 mt-1">{personalInfo.title || 'Job Title'}</p>
        </div>

        <div className="space-y-4 text-sm">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-indigo-300" />
              <span className="text-indigo-100">{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-indigo-300" />
              <span className="text-indigo-100">{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-300" />
              <span className="text-indigo-100">{personalInfo.location}</span>
            </div>
          )}
        </div>

        {skills.length > 0 && (
          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-300 border-b border-indigo-700 pb-2 mb-4">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="bg-indigo-800 text-indigo-100 px-2 py-1 rounded text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-300 border-b border-indigo-700 pb-2 mb-4">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-medium text-white text-sm">{edu.school}</h3>
                  <p className="text-xs text-indigo-200">{edu.degree}</p>
                  <p className="text-xs text-indigo-300">{edu.field}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-6">
        {personalInfo.summary && (
          <section className="mb-6">
            <h2 className="text-lg font-bold text-indigo-900 mb-3">About Me</h2>
            <p className="text-sm leading-relaxed text-gray-700">{personalInfo.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-indigo-900 mb-4">Experience</h2>
            <div className="space-y-5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <h3 className="font-semibold text-gray-900">{exp.jobTitle}</h3>
                  <p className="text-sm text-indigo-600">{exp.company}</p>
                  <p className="text-xs text-gray-500 mb-2">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section className="mt-6">
            <h2 className="text-lg font-bold text-indigo-900 mb-4">Projects</h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                  <p className="text-sm text-gray-700">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

// Technical Template
const TechnicalTemplate = ({ resume }: { resume: Resume }) => {
  const { personalInfo, experience, education, skills, projects } = resume;
  return (
    <div className="bg-white text-gray-900 p-8 min-h-[297mm] w-[210mm] mx-auto shadow-2xl font-mono">
      {/* Header */}
      <header className="border-b-2 border-gray-800 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{personalInfo.name || 'Your Name'}</h1>
        <p className="text-gray-600 mt-1">{personalInfo.title || 'Job Title'}</p>
        <div className="flex flex-wrap gap-4 mt-2 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase text-gray-700 mb-2">{'// Summary'}</h2>
          <p className="text-sm leading-relaxed">{personalInfo.summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase text-gray-700 mb-2">{'// Skills'}</h2>
          <div className="bg-gray-100 p-3 rounded">
            <code className="text-sm">{skills.join(' | ')}</code>
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase text-gray-700 mb-2">{'// Experience'}</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="border-l-2 border-gray-300 pl-4">
                <div className="flex justify-between">
                  <span className="font-semibold">{exp.jobTitle}</span>
                  <span className="text-sm text-gray-500">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
                <span className="text-sm text-gray-600">@ {exp.company}</span>
                <p className="text-sm mt-1">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase text-gray-700 mb-2">{'// Projects'}</h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <span className="font-semibold">{proj.name}</span>
                {proj.link && <span className="text-sm text-blue-600 ml-2">{proj.link}</span>}
                <p className="text-sm mt-1">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase text-gray-700 mb-2">{'// Education'}</h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between">
                <span>{edu.school} — {edu.degree}</span>
                <span className="text-sm text-gray-500">
                  {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

// Bold Template
const BoldTemplate = ({ resume }: { resume: Resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="bg-gray-900 text-white p-8 min-h-[297mm] w-[210mm] mx-auto shadow-2xl">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-5xl font-black uppercase tracking-tighter">
          {personalInfo.name || 'Your Name'}
        </h1>
        <p className="text-xl text-indigo-400 mt-2 font-bold">{personalInfo.title || 'Job Title'}</p>
        <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-400">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-8">
          <p className="text-lg leading-relaxed text-gray-300">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-black uppercase mb-4 text-indigo-400">Experience</h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id} className="border-l-4 border-indigo-500 pl-4">
                <h3 className="text-xl font-bold">{exp.jobTitle}</h3>
                <p className="text-indigo-300">{exp.company}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                </p>
                <p className="text-gray-300">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-black uppercase mb-4 text-indigo-400">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill} className="bg-indigo-600 text-white px-4 py-2 rounded-full font-bold">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <h2 className="text-2xl font-black uppercase mb-4 text-indigo-400">Education</h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <h3 className="text-lg font-bold">{edu.school}</h3>
                <p className="text-gray-400">{edu.degree} in {edu.field}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

// Compact Template
const CompactTemplate = ({ resume }: { resume: Resume }) => {
  const { personalInfo, experience, education, skills, projects } = resume;
  return (
    <div className="bg-white text-gray-900 p-6 min-h-[297mm] w-[210mm] mx-auto shadow-2xl text-sm">
      {/* Header */}
      <header className="text-center border-b border-gray-300 pb-3 mb-4">
        <h1 className="text-2xl font-bold">{personalInfo.name || 'Your Name'}</h1>
        <p className="text-gray-600">{personalInfo.title || 'Job Title'}</p>
        <div className="flex justify-center flex-wrap gap-3 mt-2 text-xs text-gray-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column */}
        <div>
          {personalInfo.summary && (
            <section className="mb-4">
              <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-1 mb-2">Summary</h2>
              <p className="leading-relaxed">{personalInfo.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-1 mb-2">Experience</h2>
              <div className="space-y-3">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <p className="font-semibold">{exp.jobTitle}</p>
                    <p className="text-gray-600">{exp.company}</p>
                    <p className="text-xs text-gray-500">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </p>
                    <p className="mt-1 text-xs">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div>
          {skills.length > 0 && (
            <section className="mb-4">
              <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-1 mb-2">Skills</h2>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span key={skill} className="bg-gray-100 px-2 py-0.5 rounded text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section className="mb-4">
              <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-1 mb-2">Education</h2>
              <div className="space-y-2">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <p className="font-semibold">{edu.school}</p>
                    <p className="text-gray-600">{edu.degree}</p>
                    <p className="text-xs text-gray-500">{edu.field}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-1 mb-2">Projects</h2>
              <div className="space-y-2">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <p className="font-semibold">{proj.name}</p>
                    <p className="text-xs">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

// Editorial Template
const EditorialTemplate = ({ resume }: { resume: Resume }) => {
  const { personalInfo, experience, education, skills } = resume;
  return (
    <div className="bg-[#faf9f6] text-gray-900 p-10 min-h-[297mm] w-[210mm] mx-auto shadow-2xl">
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-5xl font-serif italic text-gray-900">{personalInfo.name || 'Your Name'}</h1>
        <p className="text-lg text-gray-600 mt-2 font-light tracking-wide">{personalInfo.title || 'Job Title'}</p>
        <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <p className="text-lg leading-relaxed font-light italic">&ldquo;{personalInfo.summary}&rdquo;</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Experience</h2>
          <div className="space-y-8">
            {experience.map((exp) => (
              <div key={exp.id} className="grid grid-cols-4 gap-4">
                <div className="col-span-1">
                  <p className="text-sm text-gray-500">
                    {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </p>
                </div>
                <div className="col-span-3">
                  <h3 className="font-serif text-xl">{exp.jobTitle}</h3>
                  <p className="text-gray-600 italic">{exp.company}</p>
                  <p className="mt-2 text-gray-700 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Education</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="grid grid-cols-4 gap-4">
                <div className="col-span-1">
                  <p className="text-sm text-gray-500">
                    {formatDate(edu.startDate)} — {edu.current ? 'Present' : formatDate(edu.endDate)}
                  </p>
                </div>
                <div className="col-span-3">
                  <h3 className="font-serif text-lg">{edu.school}</h3>
                  <p className="text-gray-600">{edu.degree}, {edu.field}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Skills</h2>
          <p className="text-gray-700">{skills.join(' • ')}</p>
        </section>
      )}
    </div>
  );
};

export function ResumePreview({ resume }: ResumePreviewProps) {
  const { templateId } = resume;

  // Render the appropriate template
  switch (templateId) {
    case 'modern':
      return <ModernTemplate resume={resume} />;
    case 'technical':
      return <TechnicalTemplate resume={resume} />;
    case 'bold':
      return <BoldTemplate resume={resume} />;
    case 'compact':
      return <CompactTemplate resume={resume} />;
    case 'editorial':
      return <EditorialTemplate resume={resume} />;
    case 'minimal':
    default:
      return <MinimalTemplate resume={resume} />;
  }
}

