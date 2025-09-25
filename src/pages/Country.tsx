import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { MapPin, GraduationCap, Clock, Users, Star } from "lucide-react"

// Import your flag images
import GermanyFlag from "@/assets/germany.png"
import UKFlag from "@/assets/united-kingdom (1).png"
import FranceFlag from "@/assets/france (1).png"
import Latvia from "@/assets/latvia.png"

const countries = [
  {
    id: 1,
    name: "Germany",
    flag: GermanyFlag,
    visaType: "Student Visa",
    processingTime: "4-8 weeks",
    universities: "400+ Universities",
    tuitionRange: "100% FREE with Scholarships",
    rating: 4.8,
    students: "350K+",
    popularity: "Very High",
    highlights: [
      "100% scholarship opportunities",
      "Free tuition at public universities",
      "Post-study work opportunities",
      "Strong engineering programs",
    ],
    requirements: [
      "Advance level 3 minimum pass",
      "IELTS 6.0 academic",
      "Blocked account (€11,208)",
      "Health insurance",
    ],
    features: ["No Tuition Fees", "High Employment", "EU Residence"],
    progress: 95, // Example progress value
  },
  {
    id: 2,
    name: "United Kingdom",
    flag: UKFlag,
    visaType: "Student Visa",
    processingTime: "3-6 weeks",
    universities: "130+ Universities",
    tuitionRange: "£10,000-45,000/year",
    rating: 4.7,
    students: "280K+",
    popularity: "High",
    highlights: [
      "World-renowned universities",
      "20-30% scholarship",
      "With IELTS and without IELTS",
      "World class recognition university",
    ],
    requirements: [
      "OL or AL",
      "Financial proof",
      "English proficiency (optional)",
      "TB test (if applicable)",
    ],
    features: ["Top Rankings", "Flexible Entry", "Global Recognition"],
    progress: 88, // Example progress value
  },
  {
    id: 3,
    name: "France",
    flag: FranceFlag,
    visaType: "Student Visa",
    processingTime: "2-4 weeks",
    universities: "300+ Universities",
    tuitionRange: "€170-15,000/year",
    rating: 4.5,
    students: "190K+",
    popularity: "Medium",
    highlights: [
      "Low tuition fees",
      "Cultural experience",
      "EU mobility",
      "Strong business programs",
    ],
    requirements: [
      "Campus France registration",
      "Financial guarantee",
      "Academic documents",
      "French/English proficiency",
    ],
    features: ["Low Cost", "Cultural Hub", "EU Access"],
    progress: 75, // Example progress value
  },
  {
    id: 4,
    name: "Latvia",
    flag: Latvia,
    visaType: "Student Visa",
    processingTime: "3-6 weeks",
    universities: "50+ Universities",
    tuitionRange: "€2,000-12,000/year",
    rating: 4.3,
    students: "45K+",
    popularity: "Growing",
    highlights: [
      "Affordable education",
      "English-taught programs",
      "EU membership benefits",
      "Growing international community",
    ],
    requirements: [
      "Secondary education",
      "Financial proof",
      "English proficiency (optional)",
      "Health insurance",
    ],
    features: ["Budget Friendly", "EU Degree", "Safe Environment"],
    progress: 65, // Example progress value
  },
]

const Country = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  }

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <motion.div
          className="text-center mb-12 md:mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm font-semibold
              bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg">
              🌍 Country Details
            </Badge>
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600
              bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Explore Your Study Destination
          </motion.h2>
          
          <motion.p
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Detailed progress and information for each country destination
          </motion.p>
        </motion.div>

        {/* Countries List */}
        <motion.div
          className="space-y-8 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {countries.map((country) => (
            <motion.div
              key={country.id}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
            >
              <Card className="border-0 shadow-none">
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                    {/* Circular Flag */}
                    <motion.div
                      className="w-20 h-20 rounded-full overflow-hidden shadow-lg border-4 border-white"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <img
                        src={country.flag}
                        alt={`${country.name} Flag`}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    
                    {/* Country Info */}
                    <div className="flex-1 text-center sm:text-left">
                      <CardTitle className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                        {country.name}
                      </CardTitle>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-3">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {country.visaType}
                        </Badge>
                        <Badge variant="outline" className="border-green-200 text-green-700">
                          {country.popularity} Popularity
                        </Badge>
                      </div>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{country.rating} Rating</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4 text-green-500" />
                          <span>{country.students}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-purple-500" />
                          <span>{country.processingTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Progress Section */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">Application Progress</h3>
                      <span className="text-sm font-medium text-blue-600">{country.progress}%</span>
                    </div>
                    <Progress value={country.progress} className="h-3" />
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Key Features */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <GraduationCap className="h-4 w-4 text-blue-500 mr-2" />
                        Key Features
                      </h4>
                      <div className="space-y-2">
                        {country.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-700">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Requirements */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <MapPin className="h-4 w-4 text-green-500 mr-2" />
                        Requirements
                      </h4>
                      <div className="space-y-2">
                        {country.requirements.map((req, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-700">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                            {req}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* University and Tuition Info */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3">
                        <GraduationCap className="h-6 w-6 text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-600">Universities</p>
                          <p className="font-semibold text-gray-900">{country.universities}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="h-6 w-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">€</span>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Tuition Range</p>
                          <p className="font-semibold text-gray-900">{country.tuitionRange}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Country