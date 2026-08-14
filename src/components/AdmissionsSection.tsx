import React, { useState } from 'react';
import { 
  GraduationCap, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  Send, 
  HelpCircle, 
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { ELIGIBILITY_CRITERIA } from '../data/schoolData';
import { createDocument } from '../lib/firebase';
import { SectionContent } from '../types';

interface AdmissionsSectionProps {
  content?: SectionContent;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ content }) => {
  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [seekingClass, setSeekingClass] = useState('L.K.G.');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const headingText = content?.heading || 'Admissions 2025-26 Overview & Guidelines';
  const subheadingText = content?.subheading || 'Admissions Portal';
  const descText = content?.content || 'Welcome to Little Flower School. We invite parents to register early for LKG, UKG, Primary, Secondary, and Senior Secondary (Science & Commerce) streams.';

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !childName || !phone) {
      setErrorMsg('Please fill in required fields: Parent Name, Child Name, and Phone Number.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      await createDocument('inquiries', {
        parentName,
        childName,
        seekingClass,
        phone,
        email,
        message,
        status: 'New',
        createdAt: Date.now()
      });

      setSubmitSuccess(true);
      setParentName('');
      setChildName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to submit inquiry. Please check your connection or contact the school office directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-white" id="admissions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        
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

        {/* Admission Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2 relative">
            <span className="w-8 h-8 rounded-full bg-sky-900 text-amber-300 font-bold flex items-center justify-center text-sm shadow-xs">1</span>
            <h3 className="font-bold text-slate-900 font-serif text-base pt-2">Registration Form</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Obtain the prospectus & registration form from the administrative counter or submit the online inquiry below.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2 relative">
            <span className="w-8 h-8 rounded-full bg-sky-900 text-amber-300 font-bold flex items-center justify-center text-sm shadow-xs">2</span>
            <h3 className="font-bold text-slate-900 font-serif text-base pt-2">Assessment / Interview</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              K.G. interaction session or written placement assessment in English & Math for Classes I to IX & XI.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2 relative">
            <span className="w-8 h-8 rounded-full bg-sky-900 text-amber-300 font-bold flex items-center justify-center text-sm shadow-xs">3</span>
            <h3 className="font-bold text-slate-900 font-serif text-base pt-2">Document Verification</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Submission of official Birth Certificate, Transfer Certificate (TC), previous Marksheet, and Aadhar copy.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2 relative">
            <span className="w-8 h-8 rounded-full bg-sky-900 text-amber-300 font-bold flex items-center justify-center text-sm shadow-xs">4</span>
            <h3 className="font-bold text-slate-900 font-serif text-base pt-2">Enrollment & Uniform</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Payment of admission fee, issuance of roll number, book list, and school uniform measurement.
            </p>
          </div>
        </div>

        {/* Age Eligibility Table */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold text-sky-800 uppercase tracking-wider">Age Norms</span>
              <h3 className="text-xl font-bold font-serif text-slate-900">
                Class-wise Age Eligibility Matrix (As on March 31, 2025)
              </h3>
            </div>
            <span className="text-xs bg-sky-900 text-white font-semibold px-3 py-1 rounded-full">
              CISCE Standard Criteria
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-sky-900 text-white uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3.5 rounded-l-lg">Class / Grade</th>
                  <th className="p-3.5">Minimum Age</th>
                  <th className="p-3.5">Maximum Age</th>
                  <th className="p-3.5 rounded-r-lg">Mandatory Documents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ELIGIBILITY_CRITERIA.map((item, idx) => (
                  <tr key={idx} className="hover:bg-white transition">
                    <td className="p-3.5 font-bold text-slate-900">{item.className}</td>
                    <td className="p-3.5 text-slate-700 font-semibold">{item.minAge}</td>
                    <td className="p-3.5 text-slate-700 font-semibold">{item.maxAge}</td>
                    <td className="p-3.5 text-slate-600">{item.requirements}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Required Documents & Online Form Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-sky-950 text-white p-6 sm:p-8 rounded-2xl shadow-xl space-y-4 border border-sky-800">
              <div className="flex items-center gap-2 text-amber-400">
                <FileText className="w-5 h-5" />
                <h3 className="text-lg font-bold font-serif text-white">
                  Required Documents Checklist
                </h3>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Birth Certificate:</strong> Municipal Corporation / Gram Panchayat original & photocopy for K.G. & Class I.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Transfer Certificate (TC):</strong> Original TC counter-signed by Education Department for Class II onwards.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Report Card:</strong> Attested copy of previous school academic mark sheet.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Photographs:</strong> 6 recent passport-size color photographs in proper attire.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Identity Proof:</strong> Copy of Aadhar Card of Student and Parents.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-md space-y-6">
            <div>
              <span className="text-xs font-bold text-sky-800 uppercase tracking-wider">Quick Inquiry</span>
              <h3 className="text-2xl font-bold font-serif text-slate-900 mt-1">
                Online Parent Admission Inquiry Form
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Submit your child's details to receive direct callback from the Little Flower School admission desk.
              </p>
            </div>

            {submitSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-xl text-xs space-y-1">
                <p className="font-bold flex items-center gap-1.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Inquiry Submitted Successfully!
                </p>
                <p>Thank you for reaching out to Little Flower School. Our administrative office will contact you shortly on the provided phone number.</p>
              </div>
            )}

            {errorMsg && (
              <div className="bg-rose-50 border border-rose-200 text-rose-900 p-3 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmitInquiry} className="space-y-4 text-xs">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Parent / Guardian Name *</label>
                  <input 
                    type="text" 
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Mr. Rajesh Singh"
                    className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Child's Name *</label>
                  <input 
                    type="text" 
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="e.g. Aarav Singh"
                    className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Seeking Admission In Class *</label>
                  <select 
                    value={seekingClass}
                    onChange={(e) => setSeekingClass(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800 bg-white"
                  >
                    <option value="L.K.G.">L.K.G. (Lower Kindergarten)</option>
                    <option value="U.K.G.">U.K.G. (Upper Kindergarten)</option>
                    <option value="Class I">Class I</option>
                    <option value="Class II - V">Class II - V</option>
                    <option value="Class VI - IX">Class VI - IX</option>
                    <option value="Class XI Science">Class XI (Science Stream)</option>
                    <option value="Class XI Commerce">Class XI (Commerce Stream)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Phone Number *</label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800">Email Address (Optional)</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="parent@email.com"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800">Message / Any Questions</label>
                <textarea 
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Mention previous school, stream preferences, or transport query..."
                  className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-800"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-sky-900 hover:bg-sky-950 text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Submitting Inquiry...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Submit Admission Inquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
