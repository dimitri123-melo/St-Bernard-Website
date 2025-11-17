import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ProgramCard from "@/components/ProgramCard";
import StatCard from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { BookOpen, Microscope, Building2, GraduationCap, Users, Globe, Sparkles, School } from "lucide-react";
import campusImage from "@/assets/campus.jpg";
import libraryImage from "@/assets/library.jpg";
import labImage from "@/assets/3gal.jpg";
import graduationImage from "@/assets/graduation.jpg";

const Index = () => {
  const programs = [
    {
      title: "Business Administration",
      description: "Develop leadership and management skills for the global business environment.",
      icon: Building2,
      link: "/programs",
    },
    {
      title: "Engineering & Technology",
      description: "Innovative programs in civil, electrical, and computer engineering.",
      icon: Microscope,
      link: "/programs",
    },
    {
      title: "Health Sciences",
      description: "Prepare for healthcare careers with our comprehensive medical programs.",
      icon: Users,
      link: "/programs",
    },
    {
      title: "Liberal Arts",
      description: "Explore humanities, social sciences, and creative arts disciplines.",
      icon: BookOpen,
      link: "/programs",
    },
  ];

  const stats = [
    { value: 5000, label: "Students Enrolled" },
    { value: 200, label: "Expert Faculty" },
    { value: 50, label: "Degree Programs" },
    { value: 95, label: "Graduate Success Rate (%)" },
  ];

  const campusItems = [
    {
      img: campusImage,
      title: "Modern Facilities",
      text: "Contemporary classrooms, laboratories, and collaborative spaces designed for optimal learning.",
    },
    {
      img: libraryImage,
      title: "Extensive Library",
      text: "Access thousands of books, journals, and digital resources to support your academic research.",
    },
    {
      img: labImage,
      title: "Research Labs",
      text: "Cutting-edge laboratories equipped for hands-on learning and innovative research projects.",
    },
  ];

  const whyChoose = [
    {
      iconBg: "bg-primary/10 text-primary",
      icon: GraduationCap,
      title: "Academic Excellence",
      text: "Our programs meet international standards with experienced faculty committed to your success.",
    },
    {
      iconBg: "bg-accent/10 text-accent",
      icon: Globe,
      title: "Strategic Location",
      text: "Located in Bonabéri, Mboppi, Douala — Cameroon's economic capital with great internship opportunities.",
    },
    {
      iconBg: "bg-yellow-500/10 text-yellow-500",
      icon: Users,
      title: "Supportive Community",
      text: "Join a diverse, inclusive community that builds lifelong connections.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        <Hero />

        {/* Statistics Section - Premium Version */}
        <section className="relative py-20 overflow-hidden bg-gradient-to-b from-primary/10 to-transparent border-b">
          {/* Decorative floating shapes */}
          <motion.div
            className="absolute top-0 left-10 w-24 h-24 rounded-full bg-primary/20 blur-3xl"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-accent/20 blur-3xl"
            animate={{ y: [0, -25, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="container mx-auto px-4 lg:px-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-2xl transition-all p-8 text-center"
                >
                  <h3 className="text-3xl font-bold text-primary mb-2">
                    <CountUp end={stat.value} duration={2} separator="," />
                  </h3>
                  <p className="text-muted-foreground">{stat.label}</p>

                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/30 via-accent/20 to-gold/10 opacity-20 blur-2xl pointer-events-none"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Programs Section - Premium */}
        <section className="py-20 lg:py-28 bg-gradient-to-b from-transparent to-muted/5">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12 text-center"
            >
              <h2 className="mb-4 text-3xl font-bold lg:text-4xl flex items-center justify-center gap-2">
                <Sparkles className="w-7 h-7 text-primary" /> Academic Programs
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Choose from a diverse range of undergraduate and graduate programs designed to
                prepare you for success in your chosen field.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
            >
              {programs.map((program) => (
                <ProgramCard key={program.title} {...program} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Campus Life Section - Premium */}
        <section className="relative py-20 lg:py-28 bg-muted/20 overflow-hidden">
          {/* Floating shapes */}
          <motion.div
            className="absolute top-10 left-5 w-20 h-20 rounded-full bg-primary/20 blur-2xl"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12 text-center"
            >
              <h2 className="mb-4 text-3xl font-bold lg:text-4xl flex items-center justify-center gap-2">
                <School className="text-primary w-7 h-7" /> Campus Life at FST
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Experience a vibrant campus community in the heart of Douala, Bonabéri with
                state-of-the-art facilities and a supportive learning environment.
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {campusItems.map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ scale: 1.03 }}
                  className="overflow-hidden rounded-lg bg-card shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <img src={item.img} alt={item.title} className="h-48 w-full object-cover" />
                  <div className="p-6">
                    <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section - Premium */}
        <section className="py-20 lg:py-28 bg-gradient-to-b from-transparent to-muted/10">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 text-3xl font-bold lg:text-4xl"
                >
                  Why Choose St-Bernard University?
                </motion.h2>

                <div className="space-y-6">
                  {whyChoose.map((item) => (
                    <motion.div
                      key={item.title}
                      whileHover={{ scale: 1.02 }}
                      className="flex gap-4"
                    >
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}>
                        <item.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                        <p className="text-muted-foreground">{item.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8">
                  <Button size="lg" asChild>
                    <Link to="/about">Learn More About Us</Link>
                  </Button>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <img
                  src={graduationImage}
                  alt="Graduation ceremony celebration"
                  className="rounded-lg shadow-2xl border border-muted"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section - Premium */}
        <section className="hero-gradient py-20 text-primary-foreground lg:py-28 relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="container mx-auto px-4 text-center lg:px-8"
          >
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl flex justify-center items-center gap-2">
              <Sparkles className="w-7 h-7 text-yellow-500" /> Ready to Begin Your Journey?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
              Take the first step toward a bright future. Apply now and join our community of
              scholars and innovators.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/admissions">Start Your Application</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
                asChild
              >
                <Link to="/contact">Contact Admissions</Link>
              </Button>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
