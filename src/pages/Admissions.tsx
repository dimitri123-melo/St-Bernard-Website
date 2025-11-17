import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Calendar,
  FileText,
  DollarSign,
  GraduationCap,
  PhoneCall,
  Mail,
  Info
} from "lucide-react";
import { motion } from "framer-motion";

const Admissions = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">

        {/* Page Header */}
        <section className="hero-gradient py-24 text-primary-foreground relative overflow-hidden">
          <img
            src="/images/campus.jpg"
            className="absolute inset-0 h-full w-full object-cover brightness-[0.55]"
          />

          {/* Decorative background icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.15, scale: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            className="absolute top-8 left-10"
          >
            <GraduationCap className="h-16 w-16" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.15, scale: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", delay: 0.5 }}
            className="absolute bottom-8 right-10"
          >
            <FileText className="h-16 w-16" />
          </motion.div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-4 text-4xl font-extrabold tracking-tight lg:text-5xl drop-shadow-lg">
                Admissions
              </h1>
              <p className="text-lg drop-shadow-lg">
                Start your journey at St-Bernard University
              </p>
              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-primary-foreground/40"></div>
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="py-20 lg:py-28 bg-gradient-to-b from-primary/5 to-transparent">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-4xl">

              <h2 className="mb-10 text-center text-3xl font-bold flex items-center justify-center gap-2">
                <Info className="h-7 w-7 text-primary" />
                Application Process
              </h2>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[{
                  icon: FileText,
                  color: "bg-primary/10 text-primary",
                  title: "1. Submit Application",
                  desc: "Complete the online application form and submit all required documents."
                },{
                  icon: CheckCircle2,
                  color: "bg-accent/10 text-accent",
                  title: "2. Review",
                  desc: "Our admissions team reviews your application and supporting materials."
                },{
                  icon: Calendar,
                  color: "bg-gold/10 text-gold",
                  title: "3. Decision",
                  desc: "Receive an admission decision within 2–4 weeks."
                },{
                  icon: DollarSign,
                  color: "bg-primary/10 text-primary",
                  title: "4. Enroll",
                  desc: "Accept your offer, pay fees, and prepare for your academic journey."
                }].map((step, idx) => (
                  <Card
                    key={idx}
                    className="shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-primary/10 hover:border-primary"
                  >
                    <CardHeader>
                      <div className={`mb-2 flex h-14 w-14 items-center justify-center rounded-xl ${step.color}`}>
                        <step.icon className="h-7 w-7" />
                      </div>
                      <CardTitle className="text-lg font-semibold">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{step.desc}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="py-20 lg:py-28 bg-gradient-to-b from-primary/10 to-transparent">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-4xl">

              <h2 className="mb-10 text-3xl font-bold flex items-center gap-2">
                <CheckCircle2 className="h-7 w-7 text-primary" />
                Admission Requirements
              </h2>

              <div className="grid gap-10 md:grid-cols-2">

                {/* Undergraduate */}
                <Card className="border-l-4 border-primary shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                  <CardHeader>
                    <CardTitle className="font-bold">Undergraduate Programs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      {[
                        "High School Diploma / Baccalaureate",
                        "Official academic transcripts",
                        "Proof of English proficiency (if required)",
                        "Valid identification document",
                        "Passport-sized photographs",
                      ].map((req, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Graduate */}
                <Card className="border-l-4 border-accent shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                  <CardHeader>
                    <CardTitle className="font-bold">Graduate Programs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      {[
                        "Bachelor's degree from accredited institution",
                        "Official undergraduate transcripts",
                        "2–3 recommendation letters",
                        "Statement of purpose",
                        "CV / Resume",
                      ].map((req, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

              </div>
            </div>
          </div>
        </section>

        {/* Important Dates */}
        <section className="py-20 lg:py-28 bg-primary/5">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-4xl">

              <h2 className="mb-8 text-3xl font-bold flex items-center gap-2">
                <Calendar className="h-7 w-7 text-primary" />
                Important Dates
              </h2>

              <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-primary/10 hover:border-primary">
                <CardContent className="pt-6">
                  <div className="space-y-5">

                    {[
                      {title:"Fall Semester Deadline", desc:"September intake", date:"July 31"},
                      {title:"Spring Semester Deadline", desc:"February intake", date:"December 15"},
                      {title:"Late Applications", desc:"Case-by-case basis", date:"Contact admissions", muted:true},
                    ].map((item, i)=>(
                      <div key={i} className={`flex items-center justify-between border-b pb-4 ${item.muted?"opacity-80":""}`}>
                        <div>
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                        <span className={`${item.muted?"text-sm text-muted-foreground":"text-lg font-semibold text-primary"}`}>{item.date}</span>
                      </div>
                    ))}

                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative hero-gradient py-20 text-primary-foreground lg:py-28 overflow-hidden">

          {/* Background Image */}
          <img
            src="/images/campus.jpg"
            alt="University CTA Background"
            className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.45]"
          />

          {/* Soft Overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />

          {/* CONTENT */}
          <div className="relative container mx-auto px-4 text-center lg:px-8">

            <div className="flex justify-center gap-6 mb-6 opacity-90">
              <PhoneCall className="h-8 w-8 drop-shadow-lg" />
              <Mail className="h-8 w-8 drop-shadow-lg" />
              <GraduationCap className="h-8 w-8 drop-shadow-lg" />
            </div>

            <h2 className="mb-4 text-3xl font-bold lg:text-4xl drop-shadow-md">
              Ready to Apply?
            </h2>

            <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90 drop-shadow-md">
              Take the first step towards your future at Saint-Bernard University.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="shadow-xl hover:scale-105 transition rounded-xl backdrop-blur-sm"
              >
                Start Application
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 bg-primary-foreground/10 
                           text-primary-foreground shadow-xl hover:scale-105 transition rounded-xl backdrop-blur-sm"
              >
                Contact Admissions
              </Button>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Admissions;
