import { skillCategories } from '../constants';
import { IconTile } from './Icon';
import SectionHeader from './SectionHeader';

const Skills = () => (
  <section id="skills" tabIndex={-1} aria-labelledby="skills-heading" className="bg-primary py-16 sm:py-20">
    <div className="container-page">
      <SectionHeader id="skills-heading" eyebrow="04 · Skills" title="Skills" />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {skillCategories.map(category => (
          <div key={category.title} className="card reveal p-6 md:[&:last-child:nth-child(odd)]:col-span-2">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-textPrimary">
              <IconTile name={category.icon} />
              {category.title}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {category.skills.map(skill => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
