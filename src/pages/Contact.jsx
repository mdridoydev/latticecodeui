
import React, { useState } from "react";
import { ContactMessage } from "@/api/entities";
import { User } from "@/api/entities"; // Added import for User entity
import { SendEmail } from "@/api/integrations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle, Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    project_type: "",
    message: "",
    honeypot: "" // Anti-spam field
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Anti-spam check
    if (formData.honeypot) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Save to database
      await ContactMessage.create({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        project_type: formData.project_type,
        message: formData.message
      });

      // Find an admin user to send the notification to
      const admins = await User.filter({ role: 'admin' });
      if (admins.length > 0) {
        const adminEmail = admins[0].email;
        // Send email to site owner (app admin)
        await SendEmail({
          to: adminEmail,
          subject: `[New Lead] ${formData.subject} — ${formData.name}`,
          body: `
New contact form submission:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Project Type: ${formData.project_type || "Not specified"}
Subject: ${formData.subject}

Message:
${formData.message}

---
Submitted at: ${new Date().toLocaleString()}
          `
        });
      } else {
        console.warn("Contact form submitted, but no admin user found to send notification email.");
      }

      // Send auto-reply to user
      await SendEmail({
        to: formData.email,
        subject: "Thank you for contacting LatticeCode!",
        from_name: "LatticeCode Team",
        body: `
Hi ${formData.name},

Thank you for reaching out to LatticeCode! We've received your inquiry about "${formData.subject}" and will get back to you within 24 hours.

Our team is excited to learn more about your project and discuss how we can help transform your digital presence.

Best regards,
The LatticeCode Team

---
This is an automated response. Please do not reply to this email.
For urgent matters, call us at +8801786490687.
        `
      });

      setSubmitStatus('success');
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        project_type: "",
        message: "",
        honeypot: ""
      });

    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus('error');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-sora font-bold text-4xl md:text-5xl text-gray-900 mb-6">
            Let's Start Your <span className="text-gradient">Digital Journey</span>
          </h1>
          <p className="text-xl text-gray-600 font-inter max-w-2xl mx-auto">
            Ready to transform your business? Get in touch and let's discuss how we can help you achieve your goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="animate-fade-in">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h2 className="font-sora font-semibold text-2xl text-gray-900 mb-6">
                Send us a message
              </h2>

              {submitStatus === 'success' && (
                <Alert className="mb-6 border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.
                  </AlertDescription>
                </Alert>
              )}

              {submitStatus === 'error' && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Something went wrong. Please try again or contact us directly.
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Anti-spam honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={formData.honeypot}
                  onChange={(e) => handleInputChange('honeypot', e.target.value)}
                  className="absolute left-[-9999px] opacity-0"
                  tabIndex="-1"
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="font-inter font-medium">Full Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`mt-2 rounded-xl border-2 transition-colors ${errors.name ? 'border-red-300' : 'border-gray-200 focus:border-green-500'}`}
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1 font-inter">{errors.name}</p>}
                  </div>

                  <div>
                    <Label htmlFor="email" className="font-inter font-medium">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`mt-2 rounded-xl border-2 transition-colors ${errors.email ? 'border-red-300' : 'border-gray-200 focus:border-green-500'}`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1 font-inter">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone" className="font-inter font-medium">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="mt-2 rounded-xl border-2 border-gray-200 focus:border-green-500 transition-colors"
                      placeholder="+880 xxx xxx xxxx"
                    />
                  </div>

                  <div>
                    <Label htmlFor="project_type" className="font-inter font-medium">Project Type</Label>
                    <Select value={formData.project_type} onValueChange={(value) => handleInputChange('project_type', value)}>
                      <SelectTrigger className="mt-2 rounded-xl border-2 border-gray-200 focus:border-green-500">
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AI Agent Development">AI Agent Development</SelectItem>
                        <SelectItem value="Responsive Website">Responsive Website</SelectItem>
                        <SelectItem value="WordPress Website">WordPress Website</SelectItem>
                        <SelectItem value="SEO Services">SEO Services</SelectItem>
                        <SelectItem value="Content Writing">Content Writing</SelectItem>
                        <SelectItem value="Graphics/Logo">Graphics/Logo</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject" className="font-inter font-medium">Subject *</Label>
                  <Input
                    id="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className={`mt-2 rounded-xl border-2 transition-colors ${errors.subject ? 'border-red-300' : 'border-gray-200 focus:border-green-500'}`}
                    placeholder="How can we help you?"
                  />
                  {errors.subject && <p className="text-red-500 text-sm mt-1 font-inter">{errors.subject}</p>}
                </div>

                <div>
                  <Label htmlFor="message" className="font-inter font-medium">Message *</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className={`mt-2 rounded-xl border-2 transition-colors resize-none ${errors.message ? 'border-red-300' : 'border-gray-200 focus:border-green-500'}`}
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1 font-inter">{errors.message}</p>}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gradient-primary text-white py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending Message...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="animate-fade-in animation-delay-300">
            <div className="space-y-8">
              <div>
                <h2 className="font-sora font-semibold text-2xl text-gray-900 mb-6">
                  Get in touch
                </h2>
                <p className="text-gray-600 font-inter leading-relaxed mb-8">
                  We're here to help you succeed. Reach out through any of these channels and 
                  let's discuss your next digital project.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-sora font-semibold text-lg text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600 font-inter">+8801786490687</p>
                    <p className="text-sm text-gray-500 font-inter">Available 9 AM - 6 PM (GMT+6)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-sora font-semibold text-lg text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600 font-inter">contact@latticecode.pro</p>
                    <p className="text-sm text-gray-500 font-inter">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-sora font-semibold text-lg text-gray-900 mb-1">Location</h3>
                    <p className="text-gray-600 font-inter">
                      Muzuggni Residence Area<br />
                      Road 13, Khulna<br />
                      Bangladesh
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-sora font-semibold text-lg text-gray-900 mb-1">Response Time</h3>
                    <p className="text-gray-600 font-inter">Within 2 hours</p>
                    <p className="text-sm text-gray-500 font-inter">Average response time for inquiries</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <div className="bg-gray-200 h-64 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 font-inter">Interactive Map Coming Soon</p>
                    <p className="text-sm text-gray-500 font-inter">Khulna, Bangladesh</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
