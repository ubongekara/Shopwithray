import { useState } from "react";
import { apiRequest } from "../api";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Clock,
  CheckCircle2,
} from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setError("");
    setSending(true);
    try {
      await apiRequest("/contact", { method: "POST", body: JSON.stringify(formData) });
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (requestError) { setError(requestError.message); }
    finally { setSending(false); }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Studio",
      detail: "102 Luxury Boulevard, Suite 400",
      subDetail: "Victoria Island, Lagos",
    },
    {
      icon: Mail,
      title: "Email Us",
      detail: "support@shopwithray.com",
      subDetail: "concierge@shopwithray.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      detail: "+234 (0) 800 RAY SHOP",
      subDetail: "Mon – Fri: 9:00 AM – 6:00 PM",
    },
  ];

  const faqs = [
    {
      q: "What is your average response time?",
      a: "Our customer concierge team typically responds to all enquiries within 2 to 4 business hours.",
    },
    {
      q: "How can I track my existing order?",
      a: "Log into your account and visit the Orders section, or use the tracking link sent in your dispatch confirmation email.",
    },
    {
      q: "Do you offer international shipping?",
      a: "Yes, we ship globally via express courier. Delivery timelines range from 3 to 7 business days.",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Header Banner */}
      <section className="bg-black text-white py-16 md:py-24 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <h1 className="font-head text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
            We'd Love To Hear From You
          </h1>
          <p className="font-body text-gray-300 tracking-wider text-md md:text-base max-w-xl mx-auto leading-relaxed">
            Have a question about our collections, sizing guidance, or an
            existing order? Drop us a note below.
          </p>
        </div>
      </section>

      {/* Main Form & Information Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-gray-100 shadow-xs">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-gray-50 rounded-full border border-gray-200 text-black">
                <MessageSquare className="size-5" />
              </div>
              <div>
                <h2 className="font-head text-2xl font-bold uppercase text-black">
                  Send a Message
                </h2>
                <p className="font-body tracking-wider text-gray-600 text-sm">
                  Fill out the details and we'll get back to you shortly.
                </p>
              </div>
            </div>

            {submitted && (
              <div className="mb-6 flex items-center gap-3 bg-black text-white p-4 rounded-xl transition-all duration-300">
                <CheckCircle2 className="size-5 shrink-0 text-white" />
                <p className="font-body text-xs md:text-sm font-semibold">
                  Thank you! Your message has been sent successfully.
                </p>
              </div>
            )}
            {error && <p role="alert" className="mb-4 text-xs font-semibold text-red-600">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-xs font-bold uppercase tracking-wider text-black"
                  >
                    Full Name <span className="text-black">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-black placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-200 text-sm font-medium"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-black"
                  >
                    Email Address <span className="text-black">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-black placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-200 text-sm font-medium"
                  />
                </div>
              </div>

              {/* Subject Input */}
              <div className="space-y-2">
                <label
                  htmlFor="subject"
                  className="block text-xs font-bold uppercase tracking-wider text-black"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Order enquiry, sizing guidance, feedback..."
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-black placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-200 text-sm font-medium"
                />
              </div>

              {/* Message Textarea */}
              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider text-black"
                >
                  Message <span className="text-black">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your note here..."
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-black placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-black transition-all duration-200 text-sm font-medium resize-none"
                />
              </div>

              {/* Action Button matching Card.jsx button styles */}
              <button
                type="submit"
                className="mt-5 cursor-pointer w-full flex items-center justify-center gap-2 bg-black text-white font-bold py-3.5 px-4 hover:bg-[#3d1f00] active:scale-[0.98] transition-all duration-200 uppercase text-xs tracking-wider shadow-sm"
              >
                <Send className="size-3.5" />
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Right Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              {contactInfo.map((info, idx) => {
                const IconComponent = info.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-xs hover:shadow-xl transition-all duration-300"
                  >
                    <div className="p-3 rounded-full bg-black text-white shrink-0">
                      <IconComponent className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-head text-base font-bold text-black">
                        {info.title}
                      </h3>
                      <p className="font-body tracking-wider text-black font-semibold text-sm mt-0.5">
                        {info.detail}
                      </p>
                      <p className="font-body tracking-wider text-gray-500 text-xs mt-0.5">
                        {info.subDetail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Operating Hours Box */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-black font-bold font-head text-sm uppercase tracking-wider">
                <Clock className="size-4" />
                Hours of Operation
              </div>
              <div className="space-y-2 text-xs text-gray-700 font-semibold font-body">
                <div className="flex tracking-wider justify-between border-b border-gray-200 pb-2">
                  <span>Monday – Friday</span>
                  <span className="text-black font-bold">
                    9:00 AM – 6:00 PM
                  </span>
                </div>
                <div className="flex tracking-wider justify-between border-b border-gray-200 pb-2">
                  <span>Saturday</span>
                  <span className="text-black font-bold">
                    10:00 AM – 4:00 PM
                  </span>
                </div>
                <div className="flex tracking-wider justify-between">
                  <span>Sunday</span>
                  <span className="text-gray-400 font-bold">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-16 px-4 border-t border-gray-100">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <span className="font-body text-md text-[#3d1f00] font-bold uppercase tracking-wider">
              Need Answers?
            </span>
            <h2 className="font-head text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-black">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-2"
              >
                <h3 className="font-head  font-bold text-base text-black group-hover:text-[#3d1f00] transition-colors">
                  {faq.q}
                </h3>
                <p className="font-body tracking-wider text-gray-700 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
