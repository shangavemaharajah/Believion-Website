import React, { useRef, useState } from "react"
import emailjs from "@emailjs/browser"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import TelephoneSolidRounded from "./icons copy/contact/TelephoneSolidRounded"
import MessageMultiple01SolidRounded from "./icons copy/contact/MessageMultiple01SolidRounded"
import Location05SolidRounded from "./icons copy/contact/Location05SolidRounded"
import Clock01SolidRounded from "./icons copy/contact/Clock01SolidRounded"
import Mail02SolidRounded from "./icons copy/Team/Mail02SolidRounded"
import { fadeInUp, fadeInLeft, fadeInRight } from "@/components/ui/motion"

const Contact = () => {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Validation functions
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string) => {
    // Basic phone validation - allows + followed by digits, spaces, and hyphens
    const phoneRegex = /^\+?[0-9\s\-\(\)]{10,}$/
    return phoneRegex.test(phone)
  }

  const validateForm = () => {
    if (!form.current) return false

    const formData = new FormData(form.current)
    const newErrors: Record<string, string> = {}
    let isValid = true

    // Validate first name
    const firstName = formData.get('first_name') as string
    if (!firstName || firstName.trim() === '') {
      newErrors.first_name = "First name is required"
      isValid = false
    }

    // Validate last name
    const lastName = formData.get('last_name') as string
    if (!lastName || lastName.trim() === '') {
      newErrors.last_name = "Last name is required"
      isValid = false
    }

    // Validate email
    const email = formData.get('email') as string
    if (!email || email.trim() === '') {
      newErrors.email = "Email is required"
      isValid = false
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address"
      isValid = false
    }

    // Validate phone
    const phone = formData.get('phone') as string
    if (!phone || phone.trim() === '') {
      newErrors.phone = "Phone number is required"
      isValid = false
    } else if (!validatePhone(phone)) {
      newErrors.phone = "Please enter a valid phone number"
      isValid = false
    }

    // Validate country
    const country = formData.get('country') as string
    if (!country || country === "Select a country") {
      newErrors.country = "Please select a country"
      isValid = false
    }

    // Validate message
    const message = formData.get('message') as string
    if (!message || message.trim() === '') {
      newErrors.message = "Message is required"
      isValid = false
    } else if (message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    if (!form.current) return

    setIsSubmitting(true)

    // Collect all form data
    const formData = new FormData(form.current)
    const templateParams = {
      first_name: formData.get('first_name'),
      last_name: formData.get('last_name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      country: formData.get('country'),
      message: formData.get('message'),
      to_email: 'info@believion.lk', // The recipient's email
      from_name: `${formData.get('first_name')} ${formData.get('last_name')}`,
      reply_to: formData.get('email')
    }

    emailjs
      .send(
        "service_93ajdvq",
        "template_4q7up0s",
        templateParams,
        "cmN06HI0bHC8wFVFR"
      )
      .then(
        (result) => {
          console.log("✅ Message sent successfully:", result.text)
          alert("✅ Message sent successfully!")
          form.current?.reset()
          setErrors({})
        },
        (error) => {
          console.error("❌ Failed to send message:", error.text)
          alert("❌ Something went wrong. Please try again.")
        }
      )
      .finally(() => {
        setIsSubmitting(false)
      })
  }

  return (
    <section id="contact" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
            Start Your Journey Today
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch for a free consultation and take the first step towards your European education
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* LEFT SIDE */}
          <div className={`space-y-8 ${fadeInLeft}`}>
            <div className="group">
              <div className="p-4 md:p-6">
                <div className="mb-6">
                  <h3 className="text-xl md:text-2xl font-bold text-blue-600">Contact Information</h3>
                  <p className="text-gray-600">Reach out to our expert consultants</p>
                </div>

                <div className="space-y-4 md:space-y-6">
                  <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="p-2 bg-gradient-to-r">
                      <TelephoneSolidRounded className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-blue-600">Phone</div>
                      <div className="text-gray-600">+94 74 080 4612</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="p-2 bg-gradient-to-r">
                      <Mail02SolidRounded className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-blue-600">Email</div>
                      <div className="text-gray-600">info@believion.lk</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="p-2 bg-gradient-to-r">
                      <Location05SolidRounded className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-blue-600">Address</div>
                      <div className="text-gray-600">Main Street Kalmunai -02</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="p-2 bg-gradient-to-r">
                      <Clock01SolidRounded className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-blue-600">Office Hours</div>
                      <div className="text-gray-600">Mon-Fri: 9:00 AM - 5:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-cyan-400 rounded-xl p-6 md:p-8 text-white">
              <h3 className="text-xl md:text-2xl font-bold mb-4">Why Choose Believion?</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                  <span>5 years of experience</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                  <span>Over 1000 Successful Student & Immigration Services</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                  <span>5 Years of Excellence in IT & BPO Services</span>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className={`group ${fadeInRight}`}>
            <div className="p-4 md:p-6">
              <div className="mb-6">
                <h3 className="text-xl md:text-2xl font-bold text-blue-600">Free Consultation</h3>
                <p className="text-gray-600">Fill out the form below and we'll get back to you within 24 hours</p>
              </div>

              <form ref={form} onSubmit={sendEmail} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-blue-600 mb-2 block">First Name</label>
                    <Input
                      name="first_name"
                      placeholder="John"
                      className={errors.first_name ? "border-red-500" : ""}
                    />
                    {errors.first_name && (
                      <p className="text-red-500 text-sm mt-1">{errors.first_name}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-blue-600 mb-2 block">Last Name</label>
                    <Input
                      name="last_name"
                      placeholder="Doe"
                      className={errors.last_name ? "border-red-500" : ""}
                    />
                    {errors.last_name && (
                      <p className="text-red-500 text-sm mt-1">{errors.last_name}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-600 mb-2 block">Email</label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-600 mb-2 block">Phone Number</label>
                  <Input
                    name="phone"
                    placeholder="+94 7X XXX XXXX"
                    className={errors.phone ? "border-red-500" : ""}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-600 mb-2 block">Preferred Country</label>
                  <select
                    name="country"
                    className={`w-full p-3 border rounded-md bg-white ${errors.country ? "border-red-500" : "border-gray-300"}`}
                  >
                    <option>Select a country</option>
                    <option>Germany</option>
                    <option>United Kingdom</option>
                    <option>France</option>
                    <option>Latvia</option>
                    <option>Other/Multiple</option>
                  </select>
                  {errors.country && (
                    <p className="text-red-500 text-sm mt-1">{errors.country}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-600 mb-2 block">Message</label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your educational goals..."
                    className={`min-h-[120px] ${errors.message ? "border-red-500" : ""}`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Book Free Consultation"}
                </Button>

                <p className="text-xs text-gray-600 text-center">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
