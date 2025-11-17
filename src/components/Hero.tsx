import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, BookOpen, Users, Globe } from "lucide-react";
import heroImage from "@/assets/campus.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-[95vh] overflow-hidden">
      {/* Background Image */}
      <motion.img
        src={heroImage}
        alt="Saint-Bernard University Campus"
        className="absolute inset-0 h-full w-full object-cover object-center"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
      />

      {/* Gradient Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/40" />

      {/* Floating decorative shapes */}
      <motion.div
        className="absolute top-10 left-10 w-12 h-12 rounded-full bg-primary/40 blur-2xl"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-16 h-16 rounded-full bg-accent/30 blur-3xl"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 right-1/4 w-10 h-10 rounded-full bg-gold/30 blur-2xl"
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main Content */}
      <div className="relative container mx-auto px-4 lg:px-8 flex flex-col justify-center h-full text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <h1 className="mb-6 text-5xl lg:text-7xl font-extrabold text-white leading-tight drop-shadow-xl">
            Excellence in{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-gold">
              Education
            </span>
          </h1>

          <p className="mb-10 text-lg lg:text-xl text-white/90 leading-relaxed drop-shadow-lg max-w-3xl">
            Your gateway to a distinguished academic future. Join Saint-Bernard University in
            Douala, Bonabéri and shape tomorrow through quality education, innovation, and
            global opportunities.
          </p>

          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-4"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {/* Primary CTA */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button size="lg" variant="secondary" asChild className="shadow-lg">
                <Link to="/admissions">
                  Apply Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>

            {/* Secondary CTA */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                variant="outline"
                className="border-white/50 bg-white/10 text-white hover:bg-white/20 shadow-md transition-all"
                asChild
              >
                <Link to="/programs">Explore Programs</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Premium icons floating around the text */}
        <motion.div
          className="absolute top-1/3 left-1/4"
          animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <GraduationCap className="text-primary w-10 h-10" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 right-1/3"
          animate={{ y: [0, 25, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <BookOpen className="text-accent w-10 h-10" />
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-1/2"
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <Users className="text-gold w-12 h-12" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 left-1/3"
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        >
          <Globe className="text-primary/80 w-12 h-12" />
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <motion.div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/50 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
      />
    </section>
  );
};

export default Hero;
