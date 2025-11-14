import { useEffect } from "react"
import { fadeInUp } from "@/components/ui/motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
// Countries are also displayed in the header navigation (both desktop and mobile views)
import CountryServices from "@/components/CountryServices"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

// Import your images
import GermanyImg1 from "@/assets/istockphoto-486585530-612x612.jpg"
import GermanyImg2 from "@/assets/Plan-a-trip-to-Germany.jpg"
import GermanyImg3 from "@/assets/360_F_84153835_k3tFP45bb2TVC9t4N84fpAo41cbNKzyv.jpg"
import GermanyImg4 from "@/assets/360_F_147497684_2GfgE05sJ8hxeYsZZTm6tBu2EHCc98G2.jpg"

import UKImg1 from "@/assets/big-ben-london-uk-17712924.webp"
import UKImg2 from "@/assets/big-ben-london-clock-tower-uk-thames-river-85419623.webp"
import UKImg3 from "@/assets/hero-consultation.jpg"
import UKImg4 from "@/assets/hero-consultation.jpg"

import FranceImg1 from "@/assets/360_F_147497684_2GfgE05sJ8hxeYsZZTm6tBu2EHCc98G2.jpg"
import FranceImg2 from "@/assets/istockphoto-1436430810-612x612.jpg"
import FranceImg3 from "@/assets/istockphoto-635758088-612x612.jpg"
import FranceImg4 from "@/assets/8ccd8d22-6892-406f-953a-de87e5fc1cf8.jpg"

import LatviaImg1 from "@/assets/pexels-vividcafe-681405.jpg"
import LatviaImg2 from "@/assets/pexels-pixabay-2363.jpg"
import LatviaImg3 from "@/assets/istockphoto-486585530-612x612.jpg"
import LatviaImg4 from "@/assets/pexels-vividcafe-681405.jpg"

import { FileText, Users, CheckCircle, Headphones, BookOpen, Plane, Shield, Globe, Clock, Facebook, Linkedin } from "lucide-react"

const MigrationServices = () => {
  const navigate = useNavigate();

const countries = [
  {
    id: 1,
    name: "Germany",
    images: [GermanyImg1, GermanyImg2, GermanyImg3, GermanyImg4],
    universities: "400+ Universities",
    tuitionRange: "100% FREE with Scholarships",
    processingTime: "4-8 weeks",
    details: [
      "100% scholarship opportunities",
      "Free tuition at public universities",
      "Post-study work opportunities",
      "Strong engineering programs",
    ],
    content: {
      introduction:
        "Germany has emerged as one of the most sought-after study destinations for international students, offering world-class education with minimal to no tuition fees at public universities. The country's commitment to academic excellence, combined with its robust economy and rich cultural heritage, makes it an ideal choice for students pursuing higher education.",

      educationSystem:
        "The German higher education system is renowned for its precision, innovation, and practical approach. Universities are categorized into three main types: Universities (Universitäten) focusing on theoretical education and research, Universities of Applied Sciences (Fachhochschulen) emphasizing practical skills, and Colleges of Art, Music, and Film dedicated to creative disciplines. The Bologna Process has standardized degrees across Europe, offering Bachelor's (3-4 years), Master's (1-2 years), and PhD programs.",

      tuitionFees:
        "One of Germany's most attractive features is its tuition-free policy at public universities for both domestic and international students. Students are only required to pay a semester contribution ranging from €150-€350, which covers administrative costs and includes a semester ticket for public transportation. Private universities charge tuition fees ranging from €10,000-€20,000 annually, but numerous scholarships are available.",

      livingCosts:
        "The average living costs for students in Germany range from €850-€1,200 per month, depending on the city. Major cities like Munich and Frankfurt are more expensive, while smaller cities like Leipzig and Dresden offer more affordable living options. This budget covers accommodation, food, transportation, health insurance, and personal expenses.",

      visaProcess:
        "The German student visa process involves several steps: university admission, financial proof (€11,208 per year in a blocked account), health insurance coverage, and visa application submission. The processing typically takes 4-8 weeks, and students can work 120 full days or 240 half days per year during their studies.",

      careerOpportunities:
        "Germany offers excellent post-study work opportunities with an 18-month residence permit for job seeking after graduation. The country's strong economy, particularly in engineering, IT, and business sectors, provides abundant employment prospects. International students benefit from Germany's welcoming immigration policies and high quality of life.",

      additionalPoints: [
        "World-ranked universities including Technical University of Munich, Heidelberg University, and Humboldt University",
        "Strong emphasis on research and development with state-of-the-art facilities",
        "Diverse range of English-taught programs, especially at Master's level",
        "Central European location offering travel opportunities across the continent",
        "Safe environment with high standards of living and excellent public infrastructure",
        "Vibrant international student community with numerous support services",
      ],
    },
  },
  {
    id: 2,
    name: "United Kingdom",
    images: [UKImg1, UKImg2, UKImg3, UKImg4],
    universities: "130+ Universities",
    tuitionRange: "£10,000-45,000/year",
    processingTime: "3-6 weeks",
    details: [
      "World-renowned universities",
      "20-30% scholarship",
      "With IELTS and without IELTS",
      "World class recognition university",
    ],
    content: {
      introduction:
        "The United Kingdom stands as a global leader in higher education, boasting some of the world's most prestigious universities and a rich academic tradition dating back centuries. With institutions like Oxford, Cambridge, and Imperial College London, the UK offers unparalleled educational opportunities across diverse disciplines.",

      educationSystem:
        "The UK education system is characterized by its shorter degree durations—typically three years for Bachelor's and one year for Master's programs—allowing students to enter the workforce sooner. The system emphasizes independent research, critical thinking, and specialized knowledge. The Quality Assurance Agency for Higher Education (QAA) maintains rigorous academic standards across all institutions.",

      tuitionFees:
        "Tuition fees in the UK vary significantly based on the university, program, and student's nationality. International students can expect to pay between £10,000-£45,000 annually for undergraduate programs, with medical and laboratory-based courses at the higher end. Numerous scholarships, including Chevening, Commonwealth, and university-specific awards, provide financial support covering 20-30% of costs on average.",

      livingCosts:
        "Living expenses in the UK range from £12,000-£15,000 per year outside London and £15,000-£18,000 in London. These costs include accommodation, food, transportation, and personal expenses. University accommodation typically costs £400-£800 monthly, while private rentals vary by location.",

      visaProcess:
        "The UK student visa (Tier 4) requires confirmation of acceptance for studies (CAS), proof of sufficient funds (£1,334 per month for London, £1,023 for other cities), and English language proficiency (IELTS 6.0-7.0 or equivalent). The visa processing takes 3-6 weeks, and students can work up to 20 hours weekly during term time.",

      careerOpportunities:
        "Graduates from UK universities are highly sought after globally. The Graduate Route allows international students to stay for two years (three years for PhD graduates) after studies to work or look for employment. The UK's strong connections with industries and emphasis on employability skills enhance career prospects significantly.",

      additionalPoints: [
        "Four UK universities consistently rank in the global top 10",
        "Diverse cultural experience with students from over 200 countries",
        "Flexible pathway programs available for direct entry requirements",
        "Strong support for international students including orientation programs",
        "Excellent research opportunities with world-class facilities",
        "Rich historical and cultural experiences enhancing personal development",
      ],
    },
  },
  {
    id: 3,
    name: "France",
    images: [FranceImg1, FranceImg2, FranceImg3, FranceImg4],
    universities: "300+ Universities",
    tuitionRange: "€170-15,000/year",
    processingTime: "2-4 weeks",
    details: [
      "Low tuition fees",
      "Cultural experience",
      "EU mobility",
      "Strong business programs",
    ],
    content: {
      introduction:
        "France combines academic excellence with an unparalleled cultural experience, making it one of the most popular study destinations in Europe. From the prestigious Grandes Écoles to public universities, France offers diverse educational pathways in both French and English-taught programs.",

      educationSystem:
        "The French higher education system includes universities, Grandes Écoles (elite institutions), and specialized schools. Universities offer comprehensive education across all disciplines, while Grandes Écoles focus on specific fields like engineering, business, or political science with highly selective admission processes. The LMD system (License-Master-Doctorat) aligns with European standards.",

      tuitionFees:
        "France offers remarkably affordable education, with public universities charging only €170-€600 annually for EU students and €2,770-€3,770 for non-EU students at Bachelor's level. Grandes Écoles and private institutions charge higher fees ranging from €5,000-€15,000 per year. The French government subsidizes up to 90% of education costs, making quality education accessible.",

      livingCosts:
        "Students should budget €800-€1,200 monthly for living expenses, with Paris being more expensive than other cities. Accommodation costs range from €400-€800 monthly, and students can benefit from CAF housing assistance reducing rent by 30-40%. Other expenses include food (€300-€400), transportation (€75-€150 with student discounts), and health insurance (€20-€50 monthly).",

      visaProcess:
        "The French student visa process involves university admission, proof of financial means (€615 monthly), accommodation arrangements, and health insurance. Processing takes 2-4 weeks, and students receive a multi-year residence permit matching their study duration. International students can work up to 964 hours annually (approximately 60% of full-time employment).",

      careerOpportunities:
        "France offers excellent post-study opportunities, particularly in luxury goods, aerospace, hospitality, and business. Graduates can apply for a temporary residence permit (APS) valid for 12 months to seek employment related to their field of study. France's strategic position in Europe provides access to international job markets.",

      additionalPoints: [
        "World-class business schools including INSEAD, HEC Paris, and ESSEC",
        "Strong emphasis on research and innovation with substantial government funding",
        "Rich cultural heritage with numerous UNESCO World Heritage sites",
        "Central location in Europe enabling easy travel to neighboring countries",
        "Diverse range of English-taught programs, especially in business and engineering",
        "Excellent student life with cultural events, museums, and culinary experiences",
      ],
    },
  },
  {
    id: 4,
    name: "Latvia",
    images: [LatviaImg1, LatviaImg2, LatviaImg3, LatviaImg4],
    universities: "50+ Universities",
    tuitionRange: "€2,000-12,000/year",
    processingTime: "3-6 weeks",
    details: [
      "Affordable education",
      "English-taught programs",
      "EU membership benefits",
      "Growing international community",
    ],
    content: {
      introduction:
        "Latvia has emerged as an attractive study destination in Northern Europe, offering high-quality education at affordable costs within the European Union framework. With its strategic Baltic location, modern educational facilities, and growing international community, Latvia provides excellent value for international students.",

      educationSystem:
        "Latvia's higher education system follows the Bologna Process, offering Bachelor's (3-4 years), Master's (1-2 years), and Doctoral (3-4 years) programs. Institutions include universities, colleges, and specialized academies. The system emphasizes practical skills, research, and international collaboration, with many programs offered in English to attract international students.",

      tuitionFees:
        "Tuition fees in Latvia are significantly lower than in Western Europe, ranging from €2,000-€6,000 annually for most programs, with medical and technical courses reaching €12,000. Living costs are equally affordable at €500-€800 monthly, making Latvia one of the most cost-effective study destinations in the EU while maintaining high educational standards.",

      livingCosts:
        "Students can comfortably live in Latvia with a monthly budget of €500-€800. Accommodation costs €200-€400 monthly for student dormitories or shared apartments. Food expenses average €200-€300, transportation €30-€50 (with student discounts), and health insurance €30-€60 monthly. The affordable cost of living allows students to focus on their studies without financial stress.",

      visaProcess:
        "The Latvian student visa process requires admission to an accredited institution, proof of sufficient funds (€430 monthly), health insurance, and accommodation details. Processing takes 3-6 weeks, and students receive a temporary residence permit valid for one year, renewable annually. International students can work up to 20 hours weekly during studies and full-time during holidays.",

      careerOpportunities:
        "Latvia's growing economy offers increasing opportunities in IT, engineering, logistics, and business. As an EU member, Latvia provides access to the entire European job market. Graduates can extend their residence permit for up to six months to seek employment, and those finding jobs can apply for long-term residence permits.",

      additionalPoints: [
        "High-quality medical education with recognized degrees worldwide",
        "Safe and peaceful environment with low crime rates",
        "Beautiful natural landscapes including forests, lakes, and Baltic Sea coastline",
        "Rich cultural heritage blending European influences",
        "Growing number of English-taught programs across various disciplines",
        "Supportive international student services and welcoming local community",
      ],
    },
  },
]

useEffect(() => {
document.title = "Migration Services - Believion"
}, [])

const services = [
{
icon: FileText,
title: "Student Visa Processing",
description: "Complete assistance with student visa applications for European countries",
features: ["Document checklist", "Form filling assistance", "Application submission", "Status tracking"]
},
{
icon: Users,
title: "Family Reunification Visas",
description: "Helping families reunite through proper visa channels",
features: ["Eligibility assessment", "Document preparation", "Application support", "Follow-up services"]
},
{
icon: Shield,
title: "job seeking Visa & Permit",
description: "Guidance for employment-based immigration to Europe",
features: ["Work permit applications", "EU Blue Card processing", "Job search assistance", "Contract review"]
},
{
icon: Globe,
title: "Permanent Residency",
description: "Support for long-term residency and citizenship applications",
features: ["Eligibility evaluation", "Application preparation", "Language requirements", "Integration support"]
},
{
icon: Clock,
title: "Visa Extension & Renewal",
description: "Assistance with extending or renewing existing visas",
features: ["Extension applications", "Status changes", "Renewal processing", "Compliance checks"]
},
{
icon: Headphones,
title: "Appeals & Reapplications",
description: "Support for visa refusals and complex cases",
features: ["Refusal analysis", "Appeal preparation", "Reapplication strategy", "Legal representation"]
}
]

const benefits = [
"Expert guidance from experienced migration consultants",
"High success rate across all visa categories",
"Personalized approach to each case",
"Up-to-date knowledge of immigration laws",
"Transparent process with regular updates",
"End-to-end support from application to approval"
]

return (
<div>

  <section className="pt-32 pb-20 bg-gradient-subtle">
    <div className="container mx-auto px-4">
      <div className={`text-center mb-16 ${fadeInUp}`}>
        <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-6">
          Migration <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
        </h1>
        <p className="text-xl text-blue-600 max-w-3xl mx-auto mb-6">
          Professional migration services for students, professionals, and families seeking to relocate to Europe
        </p><br/>
        <p className="text-xl text-cyan-400 max-w-3xl mx-auto mb-6">
          We offer expert student visa consultation for Germany, the UK, France, Latvia, and 10+ European countries. We help students get 100% or partial scholarships and guide them through a clear and stress-free visa process.
          With over 500+ successful placements, we provide reliable support from application to arrival.
        </p><br/>
        <div className="flex justify-center space-x-4">
          <a href="https://www.facebook.com/Believionlk?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors hover-scale">
            <Facebook className="h-5 w-5 md:h-6 md:w-6 text-cyan-400" />
          </a>
          <a href="https://www.linkedin.com/company/believion/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors hover-scale">
            <Linkedin className="h-5 w-5 md:h-6 md:w-6 text-cyan-400" />
          </a>
        </div>
      </div>
    </div>
  </section>

  <section className="py-16 md:py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
          Our Migration Services
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive support for all your migration needs to European countries
        </p>
      </div>
      
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 animate-stagger">
        {services.map((service, index) => (
          <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 border hover:border-accent/20 hover-lift">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full w-fit group-hover:scale-110 transition-transform hover-scale">
                <service.icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              <CardTitle className="text-lg md:text-xl font-bold text-blue-600">{service.title}</CardTitle>
              <CardDescription className="text-sm md:text-base">
                {service.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                    <span className="text-sm text-gray-800">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>

  <section className="py-16 md:py-20 bg-gradient-subtle">
    <div className="container mx-auto px-4">
      <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
          Why Choose Our Migration Services
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Experience the difference with our expert migration consultants
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto animate-stagger">
        {benefits.map((benefit, index) => (
          <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 border hover:border-accent/20 hover-lift">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <Badge variant="outline" className="bg-gradient-to-r from-cyan-400 to-teal-400 text-white border-0 mt-1">
                  {index + 1}
                </Badge>
                <p className="text-gray-800 text-sm md:text-base">
                  {benefit}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>

  {/* Country Services Section */}
  <section className="mt-6 py-16 md:py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-12 md:mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-blue-700 mb-4"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-6">
            Choose Your Dream{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Destination
            </span>
          </h1>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
        >
          Discover the perfect study abroad opportunity with our specialized
          visa services for top European destinations.
        </motion.p>
      </div>

      {/* Country Sections */}
      <div className="space-y-16">
        {countries.map((country, idx) => (
          <motion.div
            key={country.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image Gallery - Left Side */}
              <div className="relative">
                <div className="grid grid-cols-2 grid-rows-2 gap-3 p-4 h-full min-h-[500px] lg:min-h-[600px]">
                  {/* Main Large Image - Top Left */}
                  <div className="relative col-span-2 row-span-1 rounded-xl overflow-hidden">
                    <img
                      src={country.images[0]}
                      alt={`${country.name} education system`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      style={{ maxHeight: "250px", minHeight: "250px" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 flex items-end">
                      <div className="p-4 text-white">
                        <h3 className="text-2xl md:text-3xl font-bold">
                          Study in {country.name}
                        </h3>
                        <p className="text-base opacity-90">
                          {country.universities}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Medium Image - Bottom Left */}
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={country.images[1]}
                      alt={`${country.name} campus life`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      style={{ maxHeight: "200px", minHeight: "200px" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent flex items-end">
                      <div className="p-2 text-white text-sm font-medium">
                        Campus Life
                      </div>
                    </div>
                  </div>

                  {/* Medium Image - Bottom Right */}
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={country.images[2]}
                      alt={`${country.name} student experience`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      style={{ maxHeight: "200px", minHeight: "200px" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent flex items-end">
                      <div className="p-2 text-white text-sm font-medium">
                        Student Experience
                      </div>
                    </div>
                  </div>

                  {/* Tuition Info Banner - Hidden on mobile, shown on larger screens */}
                  <div className="relative col-span-2 rounded-xl overflow-hidden hidden lg:block mt-2">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white text-center">
                      <p className="text-lg font-semibold">
                        Tuition from {country.tuitionRange}
                      </p>
                      <p className="text-sm opacity-90">
                        Processing: {country.processingTime}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Content - Right Side */}
              <div className="p-6 md:p-8 lg:p-8 flex flex-col h-full">
                <div className="space-y-6 flex-1">
                  {/* Quick Facts - Top */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
                    <h4 className="text-lg font-bold text-blue-700 mb-3">
                      Quick Facts
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="font-semibold text-gray-700 text-xs">
                          Universities:
                        </p>
                        <p className="text-gray-600 font-medium text-sm">
                          {country.universities}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-700 text-xs">
                          Tuition Range:
                        </p>
                        <p className="text-gray-600 font-medium text-sm">
                          {country.tuitionRange}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-700 text-xs">
                          Processing Time:
                        </p>
                        <p className="text-gray-600 font-medium text-sm">
                          {country.processingTime}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-700 text-xs">
                          Work Permit:
                        </p>
                        <p className="text-gray-600 font-medium text-sm">
                          During & after studies
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Tuition Info */}
                  <div className="lg:hidden bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-xl text-white text-center">
                    <p className="font-semibold">
                      Tuition from {country.tuitionRange}
                    </p>
                    <p className="text-sm opacity-90">
                      Processing: {country.processingTime}
                    </p>
                  </div>

                  {/* Content Sections with Scroll */}
                  <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
                    <div>
                      <h4 className="text-lg font-bold text-blue-600 mb-2">
                        Overview
                      </h4>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {country.content.introduction}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-blue-600 mb-2">
                        Education System
                      </h4>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {country.content.educationSystem}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-blue-600 mb-2">
                        Tuition Fees & Living Costs
                      </h4>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {country.content.tuitionFees}
                      </p>
                      <p className="text-gray-700 leading-relaxed text-sm mt-2">
                        {country.content.livingCosts}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-blue-600 mb-2">
                        Visa Process
                      </h4>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {country.content.visaProcess}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-blue-600 mb-2">
                        Career Opportunities
                      </h4>
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {country.content.careerOpportunities}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-blue-600 mb-2">
                        Key Advantages
                      </h4>
                      <ul className="grid grid-cols-1 gap-2 mt-2">
                        {country.content.additionalPoints.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start bg-gray-50 p-2 rounded-lg"
                          >
                            <span className="text-green-500 mr-2 mt-0.5 flex-shrink-0 text-sm">
                              ✓
                            </span>
                            <span className="text-gray-700 text-sm">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  {/* <Button
                    onClick={() =>
                      navigate(`/country/${country.name.toLowerCase()}`)
                    }
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-2.5 text-base font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Apply to Study in {country.name}
                  </Button> */}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Global CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mt-16"
      >
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            Our expert advisors will help you choose the perfect destination
            and guide you through every step of the application process.
          </p>
          {/* <Button
            onClick={() => navigate("/contact")}
            className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-2.5 text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
          >
            Contact Us Today
          </Button> */}
        </div>
      </motion.div>
    </div>
  </section>
  
</div>


);
};

export default MigrationServices;