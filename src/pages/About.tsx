import Header from "@/components/Header";
import Campus from "@/assets/campus.jpg";
import student from "@/assets/student.jpg";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Award, MapPin, BookOpen, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative h-[60vh] w-full overflow-hidden">
          <img
            src={Campus}
            alt="Saint-Bernard University Campus"
            className="absolute inset-0 h-full w-full object-cover brightness-[0.55]"
          />
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl font-bold text-white lg:text-6xl"
            >
              About St-Bernard University
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="mt-4 max-w-2xl text-lg text-white/90"
            >
              Committed to academic excellence and innovation since our founding
            </motion.p>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="space-y-6"
            >
              <p className="text-lg leading-relaxed">
                St-Bernard University (FST) is a leading institution of higher education located 
                in the vibrant city of Douala, specifically in Bonabéri, Mboppi, Cameroon. We are 
                dedicated to providing world-class education that prepares students for successful 
                careers and meaningful lives.
              </p>

              <p className="leading-relaxed text-muted-foreground">
                Our campus in Bonabéri offers a modern learning environment equipped with 
                state-of-the-art facilities, including contemporary classrooms, advanced laboratories, 
                an extensive library, and collaborative spaces designed to foster innovation and 
                academic excellence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src={student}
                alt="Students in Cameroon"
                className="rounded-2xl object-cover w-full h-[350px]"
              />
            </motion.div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="py-20 bg-gradient-to-b from-primary/10 to-transparent">
          <div className="container mx-auto px-4 lg:px-8 grid md:grid-cols-3 gap-10 text-center">
            <div className="space-y-3 hover:scale-105 transition-all">
              <GraduationCap className="mx-auto h-10 w-10 text-primary" />
              <h3 className="text-4xl font-bold text-primary">+5,000</h3>
              <p className="text-muted-foreground">Successful Graduates</p>
            </div>

            <div className="space-y-3 hover:scale-105 transition-all">
              <BookOpen className="mx-auto h-10 w-10 text-primary" />
              <h3 className="text-4xl font-bold text-primary">25+</h3>
              <p className="text-muted-foreground">Academic Programs</p>
            </div>

            <div className="space-y-3 hover:scale-105 transition-all">
              <MapPin className="mx-auto h-10 w-10 text-primary" />
              <h3 className="text-4xl font-bold text-primary">Top Ranked</h3>
              <p className="text-muted-foreground">In Bonabéri – Douala</p>
            </div>
          </div>
        </section>

        {/* MISSION, VISION, VALUES */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-center text-3xl font-bold mb-14">Who We Are</h2>

            <div className="grid gap-10 md:grid-cols-3">
              {[{
                icon: <Target className="h-8 w-8" />,
                title: "Our Mission",
                color: "bg-primary/10 text-primary",
                description: "To provide accessible, quality education that empowers students to become leaders and innovators in their fields."
              },{
                icon: <Eye className="h-8 w-8" />,
                title: "Our Vision",
                color: "bg-accent/10 text-accent",
                description: "To be recognized as a premier institution in Central Africa for academic excellence, research, and innovation."
              },{
                icon: <Award className="h-8 w-8" />,
                title: "Our Values",
                color: "bg-yellow-500/10 text-yellow-500",
                description: "Excellence, Integrity, Innovation, Inclusivity, and Community."
              }].map((item, i) => (
                <Card key={i} className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="pt-8">
                    <div className={`mb-5 flex h-16 w-16 items-center justify-center rounded-xl shadow-sm ${item.color}`}>
                      {item.icon}
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="bg-muted/30 py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <h2 className="text-3xl font-bold mb-10">Our History & Growth</h2>

            <div className="space-y-10 border-l-4 border-primary pl-6">
              {[
                { title: "Founding", text: "Saint-Bernard University was established with a vision to provide quality education in Cameroon." },
                { title: "Expansion", text: "We expanded into a comprehensive university serving students across Central Africa." },
                { title: "Partnerships", text: "We built global partnerships to enhance academic excellence and research." },
              ].map((item, i) => (
                <div key={i}>
                  <h3 className="font-semibold text-xl">{item.title}</h3>
                  <p className="text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Campus Gallery</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {["/images/1gal.jpg","/images/2gal.jpg","/images/3gal.jpg"].map((img, i) => (
                <motion.img
                  key={i}
                  src={img}
                  className="rounded-xl shadow-lg h-64 w-full object-cover hover:scale-105 transition-all"
                  whileHover={{ scale: 1.05 }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ACCREDITATION */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
            <h2 className="text-3xl font-bold mb-6">Accreditation & Recognition</h2>
            <p className="text-muted-foreground">
              St-Bernard University is accredited by the Ministry of Higher Education of Cameroon 
              and maintains global academic partnerships.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
