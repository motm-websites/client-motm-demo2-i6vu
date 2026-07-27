import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePopupForm } from '@/context/PopupFormContext';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SERVICES = [
  "ABM & Targeted Outreach",
  "Lead Generation",
  "Omnichannel Outreach",
  "Sales Strategy & Profiling",
  "Pipeline Management",
  "General Enquiry"
];

const INDUSTRIES = [
  "Industrial Manufacturing",
  "Engineering Product Manufacturing",
  "Precision Components",
  "Automation",
  "EPC",
  "Other"
];

const SYMPTOMS = [
  "Struggling with consistent leads",
  "Weak follow-up process",
  "Wrong targeting",
  "Poor market visibility",
  "No structured sales process",
  "Need faster pipeline growth"
];

export function PopupForm() {
  const { isOpen, closePopup, intent, prefilled } = usePopupForm();
  
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({ name: "", company: "", phone: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSuccess(false);
      setFormData({ name: "", company: "", phone: "", email: "", message: prefilled.category ? `I am a ${prefilled.category} facing: ${prefilled.symptoms?.join(', ')}` : "" });
      setSelectedService(intent || "");
      setSelectedIndustry(prefilled.category || "");
      setSelectedSymptoms(prefilled.symptoms || []);
      setErrors({});
    }
  }, [isOpen, intent, prefilled]);

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const handleNext = () => {
    if (step === 1 && !selectedService) return;
    if (step === 2 && !selectedIndustry) return;
    setStep(s => s + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Required";
    if (!formData.company) newErrors.company = "Required";
    if (!formData.phone || formData.phone.length < 10) newErrors.phone = "Valid phone required";
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Valid email required";
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(closePopup, 3000);
    }, 1500);
  };

  if (!isOpen) return null;

  const isUrgent = intent === "Lead Generation";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-sm"
      >
        <div className="absolute inset-0" onClick={closePopup} />
        
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className={`relative w-full max-w-xl bg-[var(--bg-secondary)] border ${isUrgent ? 'border-[var(--signal-amber)] shadow-[0_0_0_1px_rgba(245,158,11,0.3)]' : 'border-[var(--border-accent)] shadow-[0_0_0_1px_rgba(0,212,255,0.3)]'} rounded-3xl overflow-hidden flex flex-col max-h-[90vh]`}
        >
          {/* Header */}
          <div className={`p-6 border-b border-[var(--border-subtle)] flex items-center justify-between ${isUrgent ? 'bg-[rgba(245,158,11,0.05)]' : 'bg-[var(--bg-panel)]'}`}>
            <div>
              <h3 className="text-xl font-heading font-bold">{success ? "Request Sent" : "Start Your Growth Strategy"}</h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{isUrgent ? "Priority Intake" : "Tell us about your needs."}</p>
            </div>
            <button onClick={closePopup} className="text-[var(--text-muted)] hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Progress */}
          {!success && (
            <div className="flex justify-center gap-2 pt-6">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-2 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-gradient-accent' : step > i ? 'w-4 bg-[var(--accent-cyan)] opacity-50' : 'w-2 bg-[var(--border-subtle)]'}`} />
              ))}
            </div>
          )}

          {/* Content */}
          <div className="p-6 overflow-y-auto custom-scrollbar">
            {success ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h4 className="text-2xl font-bold mb-2">We've received your request.</h4>
                <p className="text-[var(--text-secondary)]">Our team will contact you within 24 hours.</p>
              </motion.div>
            ) : step === 1 ? (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-4">
                <h4 className="font-semibold mb-4 text-lg">What are you looking for?</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SERVICES.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedService(s)}
                      className={`p-4 rounded-xl text-left border transition-all ${selectedService === s ? 'border-[var(--accent-cyan)] bg-[rgba(0,212,255,0.05)] text-white' : 'border-[var(--border-subtle)] hover:border-gray-500 text-[var(--text-secondary)]'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div className="mt-8 flex justify-end">
                  <Button onClick={handleNext} disabled={!selectedService}>Next Step →</Button>
                </div>
              </motion.div>
            ) : step === 2 ? (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Your Industry</h4>
                  <select 
                    value={selectedIndustry} 
                    onChange={e => setSelectedIndustry(e.target.value)}
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-lg p-3 text-white outline-none focus:border-[var(--accent-cyan)] appearance-none"
                  >
                    <option value="" disabled>Select industry...</option>
                    {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Current Challenges (Select all that apply)</h4>
                  <div className="flex flex-wrap gap-2">
                    {SYMPTOMS.map(s => (
                      <button
                        key={s}
                        onClick={() => toggleSymptom(s)}
                        className={`px-3 py-2 rounded-lg text-sm border transition-all ${selectedSymptoms.includes(s) ? 'border-[var(--accent-cyan)] bg-[rgba(0,212,255,0.1)] text-white' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between mt-8">
                  <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
                  <Button onClick={handleNext} disabled={!selectedIndustry}>Final Step →</Button>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <input 
                        placeholder="Your Name *" 
                        value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full bg-[var(--bg-primary)] border ${errors.name ? 'border-red-500' : 'border-[var(--border-subtle)]'} rounded-lg p-3 outline-none focus:border-[var(--accent-cyan)]`}
                      />
                    </div>
                    <div>
                      <input 
                        placeholder="Company Name *" 
                        value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })}
                        className={`w-full bg-[var(--bg-primary)] border ${errors.company ? 'border-red-500' : 'border-[var(--border-subtle)]'} rounded-lg p-3 outline-none focus:border-[var(--accent-cyan)]`}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <input 
                        placeholder="Phone Number *" type="tel"
                        value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full bg-[var(--bg-primary)] border ${errors.phone ? 'border-red-500' : 'border-[var(--border-subtle)]'} rounded-lg p-3 outline-none focus:border-[var(--accent-cyan)]`}
                      />
                    </div>
                    <div>
                      <input 
                        placeholder="Work Email *" type="email"
                        value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full bg-[var(--bg-primary)] border ${errors.email ? 'border-red-500' : 'border-[var(--border-subtle)]'} rounded-lg p-3 outline-none focus:border-[var(--accent-cyan)]`}
                      />
                    </div>
                  </div>
                  <div>
                    <textarea 
                      placeholder="Additional details (optional)" rows={3}
                      value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-lg p-3 outline-none focus:border-[var(--accent-cyan)] resize-none"
                    />
                  </div>
                  
                  <div className="flex justify-between items-center mt-6 pt-4 border-t border-[var(--border-subtle)]">
                    <Button type="button" variant="ghost" onClick={() => setStep(2)}>← Back</Button>
                    <Button type="submit" disabled={loading}>
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Request'}
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
