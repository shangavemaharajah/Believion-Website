import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Clock, GraduationCap, MapPin, ChevronDown, ChevronUp, Star, Users, Award, Sparkles, Zap, Heart } from "lucide-react"
import { motion } from "framer-motion"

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
    gradient: "from-blue-500 to-cyan-500",
    glowColor: "blue",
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
    gradient: "from-purple-500 to-pink-500",
    glowColor: "purple",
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
    gradient: "from-green-500 to-teal-500",
    glowColor: "green",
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
    gradient: "from-orange-500 to-red-500",
    glowColor: "orange",
  },
]

const CountryCard = ({ country, index }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const getPopularityColor = (popularity) => {
    switch (popularity) {
      case "Very High": return "bg-gradient-to-r from-green-400 to-emerald-500 text-white"
      case "High": return "bg-gradient-to-r from-blue-400 to-cyan-500 text-white"
      case "Medium": return "bg-gradient-to-r from-yellow-400 to-amber-500 text-white"
      case "Growing": return "bg-gradient-to-r from-purple-400 to-pink-500 text-white"
      default: return "bg-gradient-to-r from-gray-400 to-gray-500 text-white"
    }
  }

  const getGlowEffect = (color) => {
    switch (color) {
      case "blue": return "hover:shadow-blue-500/25"
      case "purple": return "hover:shadow-purple-500/25"
      case "green": return "hover:shadow-green-500/25"
      case "orange": return "hover:shadow-orange-500/25"
      default: return "hover:shadow-gray-500/25"
    }
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: index * 0.1
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: { type: "spring" as const, stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.98 }
  }

  const contentVariants = {
    collapsed: { height: 0, opacity: 0 },
    expanded: { height: "auto", opacity: 1 }
  }

  const likeVariants = {
    initial: { scale: 1 },
    liked: { scale: [1, 1.3, 1], color: "#ec4899" }
  }

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      whileTap="tap"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="h-full"
    >
      <Card className={`h-full border-0 shadow-2xl bg-gradient-to-br from-white to-gray-50/50 backdrop-blur-sm
        transition-all duration-500 ${getGlowEffect(country.glowColor)}
        hover:shadow-2xl relative overflow-hidden group`}>
        
        {/* Animated Background Gradient */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${country.gradient} opacity-0 group-hover:opacity-5
          transition-opacity duration-1000`}
          animate={{ rotate: isHovered ? 180 : 0 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating Elements */}
        <motion.div
          className="absolute top-3 md:top-4 right-3 md:right-4"
          animate={{
            y: [0, -5, 0],
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.button
            variants={likeVariants}
            initial="initial"
            animate={isLiked ? "liked" : "initial"}
            onClick={() => setIsLiked(!isLiked)}
            className="p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg"
          >
            <Heart
              className={`h-4 w-4 md:h-5 md:w-5 ${isLiked ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`}
            />
          </motion.button>
        </motion.div>

        <CardHeader className="pb-3 md:pb-4 relative z-10">
          {/* Header with Flag and Basic Info */}
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4"
            layout
          >
            <div className="flex items-center space-x-3">
              <motion.div
                className="w-24 h-16 md:w-32 md:h-20 rounded-lg overflow-hidden shadow-lg"
                whileHover={{ scale: 1.1, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  src={country.flag}
                  alt={`${country.name} Flag`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div>
                <motion.h3
                  className="text-lg md:text-xl font-bold text-gray-900"
                  whileHover={{ color: "#3b82f6" }}
                >
                  {country.name}
                </motion.h3>
                <Badge variant="secondary" className="mt-1 bg-black/10 backdrop-blur-sm text-xs">
                  {country.visaType}
                </Badge>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="mt-2 sm:mt-0"
            >
              <Badge className={`${getPopularityColor(country.popularity)} shadow-lg text-xs`}>
                {country.popularity}
              </Badge>
            </motion.div>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            className="grid grid-cols-3 gap-2 text-center"
            layout
          >
            {[
              { icon: Star, value: country.rating, label: "Rating", colorClass: "text-yellow-500" },
              { icon: Users, value: country.students, label: "Students", colorClass: "text-green-500" },
              { icon: Clock, value: country.processingTime, label: "Processing", colorClass: "text-purple-500" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className={`bg-white/50 backdrop-blur-sm rounded-lg p-2 border border-white/20
                  hover:bg-white/70 transition-colors duration-300`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <stat.icon className={`h-3 w-3 ${stat.colorClass} mx-auto mb-1`} />
                <span className="text-xs md:text-sm font-semibold block">{stat.value}</span>
                <span className="text-xs text-gray-600">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-4 relative z-10">
          {/* Key Features */}
          <motion.div
            className="flex flex-wrap gap-1 md:gap-2"
            layout
          >
            {country.features.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge
                  variant="outline"
                  className={`bg-gradient-to-r ${country.gradient} text-white border-0 shadow-lg
                    hover:shadow-xl transition-shadow duration-300 text-xs`}
                >
                  {feature}
                </Badge>
              </motion.div>
            ))}
          </motion.div>

          {/* Universities and Tuition */}
          <motion.div
            className="space-y-2"
            layout
          >
            <motion.div
              className="flex items-center space-x-2 text-sm"
              whileHover={{ x: 5 }}
            >
              <GraduationCap className="h-4 w-4 text-blue-500" />
              <span className="font-medium text-sm md:text-base">{country.universities}</span>
            </motion.div>
            <motion.div
              className={`bg-gradient-to-r ${country.gradient} rounded-lg p-3 text-white shadow-lg
                hover:shadow-xl transition-shadow duration-300`}
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-xs md:text-sm opacity-90">Tuition Range</p>
              <p className="font-bold text-base md:text-lg">{country.tuitionRange}</p>
            </motion.div>
          </motion.div>

          {/* Expandable Content */}
          <motion.div
            variants={contentVariants}
            initial="collapsed"
            animate={isExpanded ? "expanded" : "collapsed"}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isExpanded ? 1 : 0 }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                <Award className="h-4 w-4 text-green-500 mr-2" />
                Key Highlights
              </h4>
              <ul className="space-y-1">
                {country.highlights.map((highlight, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start text-sm text-gray-700"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                  >
                    <Sparkles className="h-3 w-3 text-yellow-500 mr-2 mt-0.5" />
                    {highlight}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isExpanded ? 1 : 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4"
            >
              <h4 className="font-semibold text-gray-900 mb-2">Requirements</h4>
              <ul className="space-y-1">
                {country.requirements.map((req, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start text-sm text-gray-700"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ delay: 0.2 + idx * 0.05 }}
                  >
                    <Zap className="h-3 w-3 text-blue-500 mr-2 mt-0.5" />
                    {req}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-3 relative z-10">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className={`w-full bg-gradient-to-r ${country.gradient} text-white shadow-lg
                hover:shadow-xl transition-all duration-300 text-sm`}
            >
              {isExpanded ? (
                <>
                  Show Less <ChevronUp className="h-4 w-4 ml-2" />
                </>
              ) : (
                <>
                  View Details <ChevronDown className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button className="w-full bg-gray-900 text-white shadow-lg hover:shadow-xl
              hover:bg-black transition-all duration-300 group text-sm">
              <MapPin className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
              Explore {country.name} Opportunities
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-1"
              >
                →
              </motion.span>
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

const CountryServices = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  return (
    <section id="countries" className="py-16 md:py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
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
              🌟 Study Destinations
            </Badge>
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600
              bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Choose Your Dream Destination
          </motion.h2>
          
          <motion.p
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Discover the perfect study abroad opportunity with our specialized visa services
            for top European destinations. Start your international education journey today.
          </motion.p>
        </motion.div>

        {/* Countries Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {countries.map((country, index) => (
            <CountryCard key={country.id} country={country} index={index} />
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-12 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-2xl
                hover:shadow-3xl transition-all duration-300 px-6 md:px-8 py-3 text-base md:text-lg"
            >
              <Sparkles className="h-4 w-4 md:h-5 md:w-5 mr-2" />
              Compare All Countries
              <Zap className="h-4 w-4 md:h-5 md:w-5 ml-2" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CountryServices