import { useEffect } from "react"
import { fadeInUp } from "@/components/ui/motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Facebook, Linkedin } from "lucide-react"

const BPOServices = () => {
  useEffect(() => {
    document.title = "BPO Services - Believion"
  }, [])

  return (
    <div>
      <section className="pt-32 pb-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 ${fadeInUp}`}>
            <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-6">
              BPO <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-blue-600 max-w-3xl mx-auto">
              Comprehensive Business Process Outsourcing solutions tailored to your needs.
            </p><br/>
            <p className="text-xl text-cyan-400 max-w-3xl mx-auto">
              We offer complete BPO services, including customer support, back-office operations, and specialized KPO services.
              Our team delivers reliable, scalable solutions tailored to your business needs.
              Boost your business performance with our efficient and cost-effective BPO services.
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

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Front Office BPO</CardTitle>
                <CardDescription className="text-lg">(Customer-Facing)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Customer Support:</h4>
                    <p className="text-gray-600">Call centers, email/chat support, helpdesk services.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Technical Support:</h4>
                    <p className="text-gray-600">IT troubleshooting, software support.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Sales & Marketing Support:</h4>
                    <p className="text-gray-600">Telemarketing, lead generation, market research.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Back Office BPO</CardTitle>
                <CardDescription className="text-lg">(Internal Processes)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Finance & Accounting:</h4>
                    <p className="text-gray-600">Bookkeeping, payroll, invoicing.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">HR Services:</h4>
                    <p className="text-gray-600">Recruitment, employee data management, payroll processing.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">IT Services:</h4>
                    <p className="text-gray-600">Data entry, software maintenance, database management.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Knowledge Process Outsourcing</CardTitle>
                <CardDescription className="text-lg">(KPO)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Specialized Services:</h4>
                    <p className="text-gray-600">Advanced and specialized services like research, analytics, legal process outsourcing, and financial analysis.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BPOServices;