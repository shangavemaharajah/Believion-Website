import { Card, CardContent } from "@/components/ui/card";
import { useEffect } from "react";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/components/ui/motion";
import { motion } from "framer-motion";
import { GradientCard } from "@/components/ui/Gradient";
import partnershipImage from "../assets/logo.png";
import fintibaImage from "../assets/055403c60ea158da5965a78446cb63fa_fgraphic.jpg";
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
    document.title = "About Us - Believion";
  }, []);

  const achievements = [
    {
      icon: UserGroupSolidRounded,
      value: "500+",
      label: "Students Successfully Placed",
    },
    {
      icon: GlobeSolidRounded,
      value: "4",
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
    { name: "UK", coordinates: [-3.436, 55.3781] },
    { name: "France", coordinates: [2.2137, 46.6034] },
    { name: "Latvia", coordinates: [24.6032, 56.8796] }, // Updated
  ];

  return (
    <div>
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
            <p className="text-lg md:text-xl text-cyan-400 max-w-3xl mx-auto mb-6">
              Your trusted partner in delivering professional migration assistance, IT services, and BPO solutions designed to support seamless global operations.
            </p><br/>
            {/* <p className="text-lg md:text-xl text-cyan-400 max-w-3xl mx-auto mb-6">
              We are your trusted partner in providing professional migration support, IT services, and comprehensive BPO solutions.
Our team delivers reliable, scalable, and tailored services to strengthen your business operations.
Empower your organization with efficient, future-ready solutions for global growth and success.
            </p> */}
          </div>

          {/* Education Consultancy Achievements */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-blue-600">Education Consultancy Achievements</h3>
          </div>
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

          {/* IT Services Statistics */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-blue-600">IT Services Statistics</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16 animate-stagger">
            <GradientCard className="text-center border-0 shadow-elegant hover-lift">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                  <UserGroupSolidRounded className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                  5+ Years
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  IT Service Excellence
                </div>
              </CardContent>
            </GradientCard>
            <GradientCard className="text-center border-0 shadow-elegant hover-lift">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                  <AiWebBrowsingSolidRounded className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                  10+ Projects
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  Delivered
                </div>
              </CardContent>
            </GradientCard>
            <GradientCard className="text-center border-0 shadow-elegant hover-lift">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                  <GlobeSolidRounded className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                  5+ Global
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  Clients Served
                </div>
              </CardContent>
            </GradientCard>
            <GradientCard className="text-center border-0 shadow-elegant hover-lift">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                  <FavouriteSolidRounded className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                  24/7
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  Technical Support
                </div>
              </CardContent>
            </GradientCard>
          </div>

          {/* BPO Services Statistics */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-blue-600">BPO Services Statistics</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16 animate-stagger">
            <GradientCard className="text-center border-0 shadow-elegant hover-lift">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                  <UserGroupSolidRounded className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                  5+ Years
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  BPO Service Excellence
                </div>
              </CardContent>
            </GradientCard>
            <GradientCard className="text-center border-0 shadow-elegant hover-lift">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                  <AiWebBrowsingSolidRounded className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                  10+ Successful
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  Projects
                </div>
              </CardContent>
            </GradientCard>
            <GradientCard className="text-center border-0 shadow-elegant hover-lift">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                  <GlobeSolidRounded className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                  15 Satisfied
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  Global Clients
                </div>
              </CardContent>
            </GradientCard>
            <GradientCard className="text-center border-0 shadow-elegant hover-lift">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full w-fit hover-scale">
                  <FavouriteSolidRounded className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                  99%
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  Customer Retention Rate
                </div>
              </CardContent>
            </GradientCard>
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
                face when navigating the complex landscape of All  education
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
                the education consultancy sector. We've helped over 500
                students achieve their dreams of studying in Europe, maintaining
                a remarkable 99% visa success rate across Germany, UK, France,
                and Latvia.
              </p>
            </div>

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

      {/* Fintiba Partnership Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
              Financial Support Partner - Fintiba
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Believion's partnership with Fintiba
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div
              className={`space-y-6 text-base md:text-lg text-gray-800 ${fadeInLeft}`}
            >
              <p>
                To further simplify your journey, Believion has partnered with
                Fintiba, a secure platform that specializes in blocked
                accounts—a requirement for many international student visas,
                particularly in Germany. This partnership ensures our students
                have a smooth and reliable way to handle their required
                financial verification.
              </p>
              <p>
                Fintiba offers a streamlined process for creating and managing
                blocked accounts, which is a mandatory requirement for student
                visas to Germany. Their digital platform makes it easy for
                students to set up their accounts, transfer funds, and generate
                the necessary documentation for visa applications.
              </p>
              <p>
                Through this partnership, Believion students receive priority
                support and guidance throughout the financial verification
                process. Fintiba's expertise in German financial regulations
                combined with Believion's educational consultancy creates a
                seamless experience for students pursuing their academic dreams
                in Germany.
              </p>
            </div>

            <div className={`relative ${fadeInRight}`}>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-elegant">
                <div className="text-center mb-6">
                  <img
                    src={fintibaImage}
                    alt="Believion and Fintiba Partnership"
                    className="mx-auto mb-6 rounded-lg shadow-md w-64 max-w-md hover-scale"
                  />

                  <h3 className="text-xl font-bold text-blue-600 mb-2">
                    Partnership Benefits
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>Simplified blocked account setup process</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>Digital platform for easy account management</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>
                      Expert guidance on German financial requirements
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>Priority support for Believion students</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>
                      Seamless integration with visa application process
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Section - COMMENTED OUT */}
      {/*
        This section was previously used to display information about Believion's partnership
        with Ravana Migration. It has been commented out as the partnership is no longer active
        or the information needs to be updated. The section includes details about the collaboration,
        benefits for students, and related imagery.
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
              Partnership With Ravana Migration
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Believion's collaboration with Ravana Migration
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div
              className={`space-y-6 text-base md:text-lg text-gray-800 ${fadeInLeft}`}
            >
              <p>
                We are proud to announce our strategic partnership with Ravana
                Migration, a leading name in the migration and education
                consultancy industry. This collaboration brings together two
                powerhouse organizations with a shared vision of making
                international education accessible to students worldwide.
              </p>
              <p>
                Through this partnership, Believion and Ravana Migration combine
                their expertise, resources, and networks to provide students
                with unparalleled support throughout their journey to studying
                in Europe. Our joint efforts ensure that students receive
                comprehensive guidance from application to arrival.
              </p>
              <p>
                Together, we offer expanded services, including specialized visa
                processing, university placement assistance, pre-departure
                orientation, and post-arrival support. Our partnership
                represents a commitment to excellence and student success in the
                global education landscape.
              </p>
            </div>

            <div className={`relative ${fadeInRight}`}>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-elegant">
                <div className="text-center mb-6">
                  <img
                    src={partnershipImage}
                    alt="Believion and Ravana Migration Partnership"
                    className="mx-auto mb-6 rounded-lg shadow-md w-64 max-w-md hover-scale"
                  />

                  <h3 className="text-xl font-bold text-blue-600 mb-2">
                    Partnership Benefits
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>
                      Combined expertise in European education systems
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>Expanded network of partner universities</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>Enhanced visa processing success rates</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>Comprehensive pre and post-arrival support</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                    <span>Access to exclusive scholarship opportunities</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}
    </div>
  );
};

export default About;
