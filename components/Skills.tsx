import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="02" label="Skills" title="Tools of the trade." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.1}>
              <article className="group h-full rounded-2xl border border-line bg-coal p-7 transition-colors duration-300 hover:border-volt/60">
                <h3 className="font-display text-xl font-bold">
                  {group.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-ink px-3 py-1.5 text-sm text-paper/90 transition-colors duration-200 group-hover:border-volt/40"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
