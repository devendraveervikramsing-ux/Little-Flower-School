import React from 'react';
import { Users, GraduationCap, Award, BookOpen } from 'lucide-react';
import { StaffMember } from '../types';

interface StaffSectionProps {
  staff: StaffMember[];
}

export const StaffSection: React.FC<StaffSectionProps> = ({ staff }) => {
  return (
    <section className="py-16 bg-white" id="staff">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Educators & Mentors
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            Teaching Faculty & Administration
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm text-slate-600">
            A dedicated team of qualified educators, subject specialists, and compassionate mentors shaping young minds.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {staff.map((member) => (
            <div 
              key={member.id}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3 hover:shadow-md transition duration-300"
            >
              <div className="flex items-center gap-3">
                {member.imageUrl ? (
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-12 h-12 rounded-full object-cover shadow-xs flex-shrink-0 border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-sky-900 text-amber-400 font-bold flex items-center justify-center text-lg shadow-xs flex-shrink-0 font-serif">
                    {member.name.charAt(0)}
                  </div>
                )}
                <div>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 uppercase">
                    {member.type}
                  </span>
                  <h3 className="font-bold text-slate-900 font-serif text-base mt-0.5">
                    {member.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-200/80 text-xs text-slate-700">
                <p className="font-semibold text-sky-900">
                  {member.designation}
                </p>
                <p className="text-slate-600">
                  <strong>Dept:</strong> {member.department}
                </p>
                <p className="text-slate-500 font-medium">
                  <strong>Qual:</strong> {member.qualification}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
