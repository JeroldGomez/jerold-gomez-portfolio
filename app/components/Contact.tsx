'use client';

import Image from "next/image";
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name: string;
  email: string;
  message: string;
}

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/jeroldgomez/",
    icon: "/linkedin-logo.png",
    platform: "LinkedIn",
    handle: "/in/jeroldgomez",
    label: "Jerold Gomez on LinkedIn",
  },
  {
    href: "https://github.com/JeroldGomez",
    icon: "/github.png",
    platform: "GitHub",
    handle: "@JeroldGomez",
    label: "Jerold Gomez on GitHub",
  },
  {
    href: "https://www.facebook.com/jeroldgomez.z",
    icon: "/facebook.png",
    platform: "Facebook",
    handle: "/jeroldgomez.z",
    label: "Jerold Gomez on Facebook",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      name: '',
      email: '',
      message: ''
    };

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setSubmitStatus({ type: null, message: '' });

      try {
        const response = await fetch('/api/send-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
          setSubmitStatus({
            type: 'success',
            message: 'Message sent successfully! I will get back to you soon.'
          });
          setFormData({ name: '', email: '', message: '' });
        } else {
          throw new Error(data.error || 'Failed to send message');
        }
      } catch (error: unknown) {
        console.error('Error sending message:', error);
        setSubmitStatus({
          type: 'error',
          message: 'Failed to send message. Please try again later.'
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <section id="contact" className="flex flex-col w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 sm:mb-8 gap-2 md:gap-0"
      >
        <h2 className="text-[#fff] text-2xl font-semibold font-[family-name:var(--font-geist-sans)]">
          <span className="text-[13px] font-light font-[family-name:var(--font-geist-mono)] mr-2 opacity-70">
            04.
          </span>
          Let&apos;s Connect
        </h2>
      </motion.div>

      <div className="border-t border-neutral-800/80 pt-7 sm:pt-8 grid grid-cols-1 md:grid-cols-[12.5rem_minmax(0,1fr)] gap-7 md:gap-8 items-start">
        {/* Left channels rail */}
        <div className="flex flex-col">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            className="text-xs leading-relaxed text-[#929DA7] font-[family-name:var(--font-geist-mono)] mb-4"
          >
            Direct channels
          </motion.p>

          <div className="flex flex-col border-b border-neutral-800/80">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.platform}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.18 + index * 0.09, ease: "easeOut" }}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="group flex items-center justify-between gap-2.5 border-t border-neutral-800/80 py-3 transition-colors duration-200"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Image
                    src={link.icon}
                    alt={link.platform}
                    width={16}
                    height={16}
                    className="shrink-0 opacity-75 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="min-w-0 flex flex-col">
                    <span className="text-sm font-medium text-[#d4d4d4] group-hover:text-white transition-colors font-[family-name:var(--font-geist-sans)]">
                      {link.platform}
                    </span>
                    <span className="truncate text-[11px] text-[#929DA7] font-[family-name:var(--font-geist-mono)]">
                      {link.handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="w-3.5 h-3.5 shrink-0 text-[#929DA7] opacity-60 group-hover:opacity-100 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right intro + message form */}
        <div className="min-w-0 flex flex-col gap-5">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
            className="text-sm sm:text-[15px] leading-relaxed text-[#929DA7] font-[family-name:var(--font-geist-sans)]"
          >
            I&apos;m always open to discussing new projects, creative ideas, or opportunities. Whether you have a question or just want to say hi, I&apos;ll do my best to get back to you!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.32, ease: "easeOut" }}
            className="rounded-xl border border-neutral-800/90 bg-neutral-900/60 backdrop-blur-sm p-5 sm:p-6 transition-colors duration-200 hover:border-neutral-700/80"
          >
            <div className="flex items-center justify-between gap-4 pb-3.5 mb-5 border-b border-neutral-800/80">
              <h3 className="text-base sm:text-lg font-semibold font-[family-name:var(--font-geist-sans)] text-white">
                Send a Quick Message
              </h3>
              <span className="text-[11px] font-[family-name:var(--font-geist-mono)] text-[#929DA7]">
                Email form
              </span>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="text-[#c4c4c4] block text-xs mb-1.5 font-medium opacity-80 font-[family-name:var(--font-geist-sans)]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-3.5 py-2.5 bg-neutral-950/60 border ${
                      errors.name ? 'border-red-500' : 'border-neutral-800'
                    } rounded-lg focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-colors duration-200 text-sm text-white placeholder:text-neutral-500 font-[family-name:var(--font-geist-mono)]`}
                    placeholder="entry_name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400 font-[family-name:var(--font-geist-mono)]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="text-[#c4c4c4] block text-xs mb-1.5 opacity-80 font-medium font-[family-name:var(--font-geist-sans)]">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-3.5 py-2.5 bg-neutral-950/60 border ${
                      errors.email ? 'border-red-500' : 'border-neutral-800'
                    } rounded-lg focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-colors duration-200 text-sm text-white placeholder:text-neutral-500 font-[family-name:var(--font-geist-mono)]`}
                    placeholder="user@domain.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400 font-[family-name:var(--font-geist-mono)]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="text-[#c4c4c4] block text-xs opacity-80 mb-1.5 font-medium font-[family-name:var(--font-geist-sans)]">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-3.5 py-2.5 bg-neutral-950/60 border ${
                    errors.message ? 'border-red-500' : 'border-neutral-800'
                  } rounded-lg focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-colors duration-200 text-sm text-white placeholder:text-neutral-500 font-[family-name:var(--font-geist-mono)] resize-none`}
                  placeholder="compose_message_here..."
                ></textarea>
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400 font-[family-name:var(--font-geist-mono)]">{errors.message}</p>
                )}
              </div>

              {submitStatus.type && (
                <div className={`p-3 rounded-lg text-xs font-[family-name:var(--font-geist-mono)] ${
                  submitStatus.type === 'success' 
                    ? 'bg-green-500/10 border border-green-500/20 text-green-400' 
                    : 'bg-red-500/10 border border-red-500/20 text-red-400'
                }`}>
                  {submitStatus.message}
                </div>
              )}

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className={`cursor-pointer text-[#000] font-[family-name:var(--font-geist-sans)] rounded-lg border border-solid border-transparent transition-colors flex items-center justify-center bg-[#fff] gap-2 hover:bg-[#d4d4d4] font-medium text-sm h-11 px-5 sm:self-start ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Image src="/mail.png" alt="Send Email" width={18} height={18} />
                    Send Email
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;