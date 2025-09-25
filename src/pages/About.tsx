import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect } from "react";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/components/ui/motion";
import { motion } from "framer-motion";
import { GradientCard } from "@/components/ui/Gradient";
import UserGroupSolidRounded from "@/components/icons copy/Team/UserGroupSolidRounded";
import GlobeSolidRounded from "@/components/icons copy/Team/GlobeSolidRounded";
import AiWebBrowsingSolidRounded from "@/components/icons copy/Home/AiWebBrowsingSolidRounded";
import FavouriteSolidRounded from "@/components/icons copy/About/FavouriteSolidRounded";
import { Facebook, Linkedin } from "lucide-react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
} from "react-simple-maps";

const About = () => {
  useEffect(() => {
    document.title = "About Us - Believion Euro Visa Pathfinder";
  }, []);

  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Lead Visa Consultant",
      experience: "12+ years",
      expertise: "German & UK Education Systems",
    },
    {
      name: "Michael Chen",
      role: "Senior Education Advisor",
      experience: "10+ years",
      expertise: "French University Admissions",
    },
    {
      name: "Emma Rodriguez",
      role: "Application Specialist",
      experience: "8+ years",
      expertise: "Document Preparation & Review",
    },
    {
      name: "David Kim",
      role: "Student Success Manager",
      experience: "7+ years",
      expertise: "Pre-departure Support",
    },
  ];

  const achievements = [
    {
      icon: UserGroupSolidRounded,
      value: "1000+",
      label: "Students Successfully Placed",
    },
    {
      icon: GlobeSolidRounded,
      value: "3",
      label: "European Countries Covered",
    },
    {
      icon: AiWebBrowsingSolidRounded,
      value: "99%",
      label: "Visa Success Rate",
    },
    {
      icon: FavouriteSolidRounded,
      value: "5",
      label: "Years of Excellence",
    },
  ];

  const values = [
    {
      title: "Student-Centric Approach",
      description:
        "We put your dreams and aspirations at the center of everything we do, ensuring personalized guidance tailored to your unique goals.",
    },
    {
      title: "Expertise & Excellence",
      description:
        "Our team of seasoned professionals brings in-depth knowledge of European education systems and visa requirements.",
    },
    {
      title: "Transparency & Integrity",
      description:
        "We maintain complete transparency throughout the process, providing honest advice and regular updates on your application status.",
    },
    {
      title: "Comprehensive Support",
      description:
        "From university selection to pre-departure orientation, we provide end-to-end support for your entire journey.",
    },
  ];

  // Coordinates for countries (longitude, latitude)
const locations = [
  { name: "Germany", coordinates: [10.4515, 51.1657] },
  { name: "UK", coordinates: [-3.4360, 55.3781] },
  { name: "France", coordinates: [2.2137, 46.6034] },
  { name: "Latvia", coordinates: [24.6032, 56.8796] }, // Updated
];


  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-600 mb-4 md:mb-6">
              About{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Believion
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Your trusted partner in realizing European education dreams. We
              specialize in visa consultation and application support for
              students aspiring to study in Germany, UK, and France.
            </p>
            <div className="flex justify-center space-x-4">
              <a href="https://www.facebook.com/Believionlk?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors hover-scale">
                <Facebook className="h-5 w-5 md:h-6 md:w-6 text-cyan-400" />
              </a>
              <a href="https://www.linkedin.com/company/believion/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors hover-scale">
                <Linkedin className="h-5 w-5 md:h-6 md:w-6 text-cyan-400" />
              </a>
            </div>
          </div>

          {/* Achievements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16 animate-stagger">
            {achievements.map((achievement, index) => (
              <GradientCard
                key={index}
                className="text-center border-0 shadow-elegant hover-lift"
              >
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                    <achievement.icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                    {achievement.value}
                  </div>
                  <div className="text-gray-600 text-sm md:text-base">
                    {achievement.label}
                  </div>
                </CardContent>
              </GradientCard>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
              Our Story
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Founded with a vision to make European education accessible to
              talented students worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Story Text */}
            <div
              className={`space-y-6 text-base md:text-lg text-gray-800 ${fadeInLeft}`}
            >
              <p>
                Believion was established in 2019 by a team of passionate
                education professionals who recognized the challenges students
                face when navigating the complex landscape of European education
                and visa applications.
              </p>
              <p>
                Our journey began when our founders, themselves international
                students, experienced firsthand the difficulties of
                understanding visa requirements, selecting the right
                universities, and preparing comprehensive applications. They
                realized there was a need for a consultancy that could provide
                genuine, personalized guidance to students.
              </p>
              <p>
                Today, Believion stands as a beacon of trust and excellence in
                the education consultancy sector. We've helped over 1000
                students achieve their dreams of studying in Europe, maintaining
                a remarkable 99% visa success rate across Germany, UK, and
                France.
              </p>
            </div>

            {/* Zoomed World Map */}
            {/* Zoomed World Map with Bigger Frame */}
<div className={`relative ${fadeInRight}`}>
  <div className="relative mx-auto max-w-4xl">
    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-lg filter blur-3xl opacity-20 animate-pulse"></div>
    <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 shadow-elegant overflow-hidden">
      <div className="h-96 md:h-[500px]">
        <ComposableMap
          projectionConfig={{ scale: 1500, center: [10, 52] }}
          className="w-full h-full"
        >
          <Geographies geography="https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json">
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: { fill: "#e0f2fe", outline: "none" },
                    hover: { fill: "#bae6fd", outline: "none" },
                    pressed: { fill: "#7dd3fc", outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Animated Markers */}
          {locations.map(({ name, coordinates }, index) => (
            <Marker key={name} coordinates={coordinates}>
              <motion.circle
                r={6}
                fill="red"
                stroke="#fff"
                strokeWidth={2}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  delay: index * 0.3,
                }}
              />
              <text
                textAnchor="middle"
                y={-12}
                style={{
                  fontSize: "12px",
                  fill: "#333",
                  fontWeight: "bold",
                }}
              >
                {name}
              </text>
            </Marker>
          ))}

          {/* Animated Connections */}
          {[
            [locations[0].coordinates, locations[1].coordinates],
            [locations[0].coordinates, locations[2].coordinates],
            [locations[0].coordinates, locations[3].coordinates],
          ].map(([from, to], i) => (
            <motion.line
              key={i}
              x1={from[0]}
              y1={from[1]}
              x2={to[0]}
              y2={to[1]}
              stroke="red"
              strokeWidth={2}
              strokeDasharray="4,4"
              animate={{ strokeDashoffset: [0, 8] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                delay: i * 0.3,
              }}
            />
          ))}
        </ComposableMap>
      </div>
    </div>
  </div>
</div>

          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our every action and decision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto animate-stagger">
            {values.map((value, index) => (
              <GradientCard
                key={index}
                className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 border hover:border-accent/20 hover-lift"
              >
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-lg md:text-xl font-bold text-blue-600 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base">
                    {value.description}
                  </p>
                </CardContent>
              </GradientCard>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 animate-stagger">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="text-center group hover:shadow-card transition-all duration-300 hover:-translate-y-1 border hover:border-accent/20 hover-lift"
              >
                <CardContent className="pt-6 md:pt-8">
                  <div className="mx-auto mb-6 p-1 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-20 h-20 md:w-24 md:h-24 hover-scale">
                    <div className="bg-white rounded-full w-full h-full flex items-center justify-center">
                      <div className="text-xl md:text-2xl font-bold text-cyan-400">
                        {member.name.charAt(0)}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-blue-600 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-cyan-400 font-medium mb-2 text-sm md:text-base">
                    {member.role}
                  </p>
                  <p className="text-xs md:text-sm text-gray-600 mb-2">
                    {member.experience} experience
                  </p>
                  <p className="text-xs md:text-sm text-gray-800">
                    {member.expertise}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;
