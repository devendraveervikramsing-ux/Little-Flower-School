import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  Building2,
  ExternalLink
} from 'lucide-react';
import { INITIAL_SITE_SETTINGS } from '../data/schoolData';
import { createDocument } from '../lib/firebase';
import { SectionContent, SiteSettings } from '../types';

interface ContactSectionProps {
  content?: SectionContent;
  siteSettings?: SiteSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ content, siteSettings }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const heading = content?.heading || "Contact & Location Details";
  const subheading = content?.subheading || "Reach Out";
  const bodyDesc = content?.content || "We welcome parents, alumni, and visitors to connect with the Little Flower School administration desk.";
  
  const address = siteSettings?.address || INITIAL_SITE_SETTINGS.address;
  const phonePrimary = siteSettings?.phonePrimary || INITIAL_SITE_SETTINGS.phonePrimary;
  const phoneSecondary = siteSettings?.phoneSecondary || INITIAL_SITE_SETTINGS.phoneSecondary;
  const emailPrimary = siteSettings?.emailPrimary || INITIAL_SITE_SETTINGS.emailPrimary;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) return;

    setIsSubmitting(true);
    try {
      await createDocument('contact_messages', {
        name,
        phone,
        email,
        subject: subject || 'General Inquiry',
        message,
        createdAt: Date.now()
      });
      setSubmitSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            {subheading}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            {heading}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm text-slate-600">
            {bodyDesc}
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-900 text-amber-400 flex items-center justify-center font-bold">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 font-serif text-sm pt-2">Campus Address</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {address}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-900 text-amber-400 flex items-center justify-center font-bold">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 font-serif text-sm pt-2">Phone Lines</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              +91 {phonePrimary}<br />
              +91 {phoneSecondary}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-900 text-amber-400 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 font-serif text-sm pt-2">Email Address</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {emailPrimary}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-900 text-amber-400 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 font-serif text-sm pt-2">Office Hours</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Monday – Saturday<br />
              8:00 AM – 2:00 PM
            </p>
          </div>
        </div>

        {/* Message Form & Map Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-2xl space-y-4">
            <div>
              <span className="text-xs font-bold text-sky-800 uppercase tracking-wider">Send Message</span>
              <h3 className="text-xl font-bold font-serif text-slate-900 mt-1">
                Get In Touch With Administration
              </h3>
            </div>

            {submitSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-xl text-xs space-y-1">
                <p className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Message Received
                </p>
                <p>Thank you. Your message has been routed to the school office desk.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Your Name *</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-800"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Phone Number *</label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile number"
                    className="w-full p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-800"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-800"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800">Subject</label>
                <input 
                  type="text" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Admission / Transport / Transfer Certificate"
                  className="w-full p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-800"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800">Message *</label>
                <textarea 
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message or inquiry here..."
                  className="w-full p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-800"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-sky-900 hover:bg-sky-950 text-white font-bold text-xs py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-amber-300" />
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md h-96 relative">
              <iframe 
                src={INITIAL_SITE_SETTINGS.mapEmbedUrl}
                title="Little Flower School Ayodhya Google Map"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="bg-sky-50 border border-sky-100 p-4 rounded-xl flex items-center justify-between text-xs text-sky-950">
              <span><strong>Location:</strong> Kalyan Bhadarsa, Ayodhya, U.P. - 224209</span>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="font-bold text-sky-900 hover:underline flex items-center gap-1"
              >
                <span>Open Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
