import React from 'react';
import { Music, Flag, Trophy, Sparkles, Award, Users, CheckCircle2 } from 'lucide-react';
import { CULTURAL_EVENT_URL } from '../data/schoolData';
import { SectionContent } from '../types';

interface StudentLifeSectionProps {
  content?: SectionContent;
}

export const StudentLifeSection: React.FC<StudentLifeSectionProps> = ({ content }) => {
  const headingText = content?.heading || 'Student Life & Character Development';
  const subheadingText = content?.subheading || 'Co-Curricular Growth';
  const descText = content?.content || 'Beyond textbooks: cultivating artistic expression, musical rhythm, athletic stamina, and leadership discipline.';

  const clubs = [
    {
      title: 'School Ceremonial Brass Band',
      desc: 'Our flagship brass band trains students in trumpets, trombones, drums, and marching drills for Republic Day parades and school galas.',
      icon: Music,
      img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: 'Performing Arts & Classical Dance',
      desc: 'Training in classical Bharatanatyam, folk dance forms, and theatrical drama staged at annual functions and inter-school festivals.',
      icon: Sparkles,
      img: CULTURAL_EVENT_URL
    },
    {
      title: 'Investiture Ceremony & Houses',
      desc: 'Developing student leadership through Red, Blue, Green, and Yellow House councils led by democratically elected Head Boy and Captains.',
      icon: Flag,
      img: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: 'Sports & Martial Arts',
      desc: 'Coaching in football, cricket, volleyball, athletics, table tennis, and taekwondo self-defense for physical vigor and teamwork.',
      icon: Trophy,
      img: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  return (
    <section className="py-16 bg-white" id="student-life">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            {subheadingText}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            {headingText}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm text-slate-600">
            {descText}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clubs.map((club, idx) => {
            const Icon = club.icon;
            return (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition duration-300 space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 overflow-hidden relative">
                    <img 
                      src={club.img} 
                      alt={club.title} 
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 bg-sky-900 text-amber-300 p-2 rounded-xl shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-slate-900 font-serif text-base">
                      {club.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {club.desc}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-900">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Active School Club
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
