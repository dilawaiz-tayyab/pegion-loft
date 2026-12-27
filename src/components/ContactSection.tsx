import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { PIGEON_BREEDS } from '../data/loftData';

interface ContactSectionProps {
  preselectedTopic: string;
  onClearTopic: () => void;
}

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ preselectedTopic, onClearTopic }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: preselectedTopic || 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setForm((prev) => ({
        ...prev,
        topic: preselectedTopic,
        message:
          prev.message.trim().length === 0
            ? `Hello Pigeon Loft team, I would like to learn more about ${preselectedTopic}.`
            : prev.message,
      }));
      setSubmitted(false);
    }
  }, [preselectedTopic]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    onClearTopic();
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      topic: 'General Inquiry',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="bg-[#F5F4F1] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#7A5C43] mb-3">Contact Us</p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium tracking-tight leading-[1.12] text-[#1C1C1B] text-balance">
              Visit the loft or send an inquiry
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#57554F]">
              Reach out for young bird availability, breeding pairings, loft architecture advice, or
              private viewing appointments. We respond thoughtfully to every message.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#E3E1DC] pt-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#7A5C43] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-[#1C1C1B]">Loft Location</p>
                  <p className="mt-0.5 text-sm text-[#66645E]">
                    Meadow Ridge Lane, Countryside Estates · By appointment
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#7A5C43] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-[#1C1C1B]">Telephone</p>
                  <p className="mt-0.5 text-sm text-[#66645E] tabular-nums">+1 (555) 284-0194</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#7A5C43] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-[#1C1C1B]">Email</p>
                  <p className="mt-0.5 text-sm text-[#66645E]">hello@pigeonloft.example</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#E3E1DC] p-7 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <CheckCircle2
                    className="w-12 h-12 text-[#55614C] mx-auto stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 font-display text-2xl font-medium text-[#1C1C1B]">
                    Thank you for reaching out
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#57554F]">
                    We have received your inquiry regarding{' '}
                    <span className="font-medium text-[#1C1C1B]">{form.topic}</span>. A member of
                    our loft team will reply to{' '}
                    <span className="font-medium text-[#1C1C1B]">{form.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 px-6 py-3 rounded-full border border-[#1C1C1B] text-sm font-medium text-[#1C1C1B] hover:bg-[#1C1C1B] hover:text-white transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#1C1C1B] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(event) => {
                          setForm({ ...form, name: event.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your name"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#1C1C1B] placeholder:text-[#9A9790] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#7A5C43]/30 focus:border-[#7A5C43] ${
                          errors.name ? 'border-red-600' : 'border-[#D9D6CE]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#1C1C1B] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(event) => {
                          setForm({ ...form, email: event.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#1C1C1B] placeholder:text-[#9A9790] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#7A5C43]/30 focus:border-[#7A5C43] ${
                          errors.email ? 'border-red-600' : 'border-[#D9D6CE]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-[#1C1C1B] mb-2"
                    >
                      Breed or Service of Interest
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(event) => setForm({ ...form, topic: event.target.value })}
                      className="w-full rounded-xl border border-[#D9D6CE] px-4 py-3 text-sm text-[#1C1C1B] bg-white focus:outline-none focus:ring-2 focus:ring-[#7A5C43]/30 focus:border-[#7A5C43]"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      {PIGEON_BREEDS.map((breed) => (
                        <option key={breed.id} value={breed.name}>
                          {breed.name}
                        </option>
                      ))}
                      <option value="Selective Breeding & Pedigree Pairing">
                        Selective Breeding &amp; Pedigree Pairing
                      </option>
                      <option value="Racing & Endurance Conditioning">
                        Racing &amp; Endurance Conditioning
                      </option>
                      <option value="Modern Loft Design Consulting">
                        Modern Loft Design Consulting
                      </option>
                      <option value="Nutrition & Loft Wellness Programs">
                        Nutrition &amp; Loft Wellness Programs
                      </option>
                      <option value="Private Loft Visit">Private Loft Visit</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#1C1C1B] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(event) => {
                        setForm({ ...form, message: event.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell us about your loft goals, preferred breed, or questions..."
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-[#1C1C1B] placeholder:text-[#9A9790] bg-white resize-y transition-colors focus:outline-none focus:ring-2 focus:ring-[#7A5C43]/30 focus:border-[#7A5C43] ${
                        errors.message ? 'border-red-600' : 'border-[#D9D6CE]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#66645E]">
                      Typical response within one business day.
                    </p>
                    <button
                      type="submit"
                      className="px-7 py-3.5 rounded-full bg-[#1C1C1B] text-white text-sm font-medium hover:bg-[#7A5C43] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A5C43]"
                    >
                      Send Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
