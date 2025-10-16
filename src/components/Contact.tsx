import React, { useRef } from "react"
import emailjs from "emailjs-com"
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

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!form.current) return

    emailjs
      .sendForm(
        "service_93ajdvq", 
        "template_5af3rzk", 
        form.current,
        "cmN06HI0bHC8wFVFR"
      )
      .then(
        () => {
          alert("✅ Message sent successfully!")
          form.current?.reset()
        },
        (error) => {
          console.error("❌ Failed to send message:", error.text)
          alert("❌ Something went wrong. Please try again.")
        }
      )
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
                    <Input name="first_name" placeholder="John" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-blue-600 mb-2 block">Last Name</label>
                    <Input name="last_name" placeholder="Doe" required />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-600 mb-2 block">Email</label>
                  <Input type="email" name="email" placeholder="john@example.com" required />
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-600 mb-2 block">Phone Number</label>
                  <Input name="phone" placeholder="+94 7X XXX XXXX" required />
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-600 mb-2 block">Preferred Country</label>
                  <select name="country" className="w-full p-3 border border-gray-300 rounded-md bg-white" required>
                    <option>Select a country</option>
                    <option>Germany</option>
                    <option>United Kingdom</option>
                    <option>France</option>
                    <option>Latvia</option>
                    <option>Other/Multiple</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-blue-600 mb-2 block">Message</label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your educational goals..."
                    className="min-h-[120px]"
                    required
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  Book Free Consultation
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
