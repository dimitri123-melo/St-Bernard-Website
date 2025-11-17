import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  SendHorizonal,
  Globe,
  Building2
} from "lucide-react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_gwe7jtt",    // Replace with your EmailJS service ID
        "template_75vjo4u",   // Replace with your EmailJS template ID
        e.target,
        "OyNr9t5Pohw61WjO4"        // Replace with your EmailJS user/public key
      )
      .then(
        () => {
          alert("Message sent successfully! 🎉");
          e.target.reset();
        },
        (error) => {
          alert("Failed to send message. Please try again later.");
          console.error(error.text);
        }
      );
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* ====================== PAGE HEADER ====================== */}
        <section className="relative py-28 overflow-hidden">
          <img
            src="/images/campus.jpg"
            className="absolute inset-0 h-full w-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-background/20" />
          <div className="absolute top-10 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-primary/40 blur-3xl opacity-20" />

          <div className="relative container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="mx-auto max-w-3xl text-center"
            >
              <h1 className="mb-4 flex items-center justify-center gap-3 text-4xl font-extrabold tracking-tight text-primary-foreground lg:text-5xl">
                <Building2 className="h-10 w-10 text-gold drop-shadow-md" />
                Contact Us
              </h1>

              <p className="text-lg text-primary-foreground/90 flex items-center justify-center gap-2">
                <Globe className="h-5 w-5 text-gold" /> Get in touch with St-Bernard University
              </p>

              <div className="mt-6 mx-auto h-1 w-24 rounded-full bg-gold/80 shadow-lg shadow-gold/40" />
            </motion.div>
          </div>
        </section>

        {/* ====================== CONTACT CONTENT ====================== */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-2">

              {/* -------- LEFT SIDE: CONTACT INFORMATION -------- */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9 }}
              >
                <h2 className="mb-10 text-3xl font-bold tracking-tight">Get in Touch</h2>

                <div className="space-y-7">
                  {/* Address */}
                  <Card className="transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] bg-background/60 backdrop-blur-md border-primary/10">
                    <CardContent className="flex gap-4 pt-6">
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-inner"
                      >
                        <MapPin className="h-6 w-6" />
                      </motion.div>

                      <div>
                        <h3 className="mb-1 font-semibold">Campus Address</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Bonabéri, Mboppi <br /> Douala, Cameroon
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Phone */}
                  <Card className="transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] bg-background/60 backdrop-blur-md border-accent/10">
                    <CardContent className="flex gap-4 pt-6">
                      <motion.div
                        whileHover={{ rotate: 12 }}
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent shadow-inner"
                      >
                        <Phone className="h-6 w-6" />
                      </motion.div>

                      <div>
                        <h3 className="mb-1 font-semibold">Phone</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Main: +237 XXX XXX XXX <br /> Admissions: +237 XXX XXX XXX
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Email */}
                  <Card className="transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] bg-background/60 backdrop-blur-md border-gold/10">
                    <CardContent className="flex gap-4 pt-6">
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold shadow-inner"
                      >
                        <Mail className="h-6 w-6" />
                      </motion.div>

                      <div>
                        <h3 className="mb-1 font-semibold">Email</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          General: info@stbernard.cm <br />
                          Admissions: admissions@stbernard.cm
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Hours */}
                  <Card className="transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] bg-background/60 backdrop-blur-md border-primary/10">
                    <CardContent className="flex gap-4 pt-6">
                      <motion.div
                        whileHover={{ rotate: -12 }}
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-inner"
                      >
                        <Clock className="h-6 w-6" />
                      </motion.div>

                      <div>
                        <h3 className="mb-1 font-semibold">Office Hours</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Monday - Friday: 8:00 AM - 5:00 PM <br />
                          Saturday: 9:00 AM - 2:00 PM <br /> Sunday: Closed
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>

              {/* -------- RIGHT SIDE: PREMIUM CONTACT FORM -------- */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9 }}
              >
                <Card className="hover:shadow-2xl transition-all duration-300 bg-background/70 backdrop-blur-md border-primary/10">
                  <CardContent className="pt-8 px-6 md:px-10">
                    <h3 className="mb-7 text-2xl font-bold flex items-center gap-2 text-primary">
                      <SendHorizonal className="h-6 w-6" /> Send us a Message
                    </h3>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input name="firstName" id="firstName" placeholder="John" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input name="lastName" id="lastName" placeholder="Doe" required />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          name="email"
                          id="email"
                          type="email"
                          placeholder="john.doe@example.com"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input name="phone" id="phone" type="tel" placeholder="+237 XXX XXX XXX" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input name="subject" id="subject" placeholder="How can we help you?" required />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          name="message"
                          id="message"
                          placeholder="Tell us more about your inquiry..."
                          rows={5}
                          required
                        />
                      </div>

                      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                        <Button
                          type="submit"
                          className="w-full shadow-md shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
                          size="lg"
                        >
                          <SendHorizonal className="mr-2 h-5 w-5" /> Send Message
                        </Button>
                      </motion.div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ====================== MAP SECTION ====================== */}
        <section className="relative bg-muted/20 py-20 overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-4xl text-center space-y-6">
              <h2 className="text-3xl font-bold tracking-tight">Visit Our Campus</h2>
              <p className="text-muted-foreground">
                We're located in Bonabéri, Mboppi, Douala – easily accessible from all parts of the city.
              </p>

              <div className="aspect-video rounded-xl shadow-lg border border-primary/10 overflow-hidden relative">
                <iframe
                  title="Saint‑Bernard University Campus Map"
                  src="https://www.google.com/maps?q=Saint+Bernard+University+Bonaberi+Douala&output=embed"
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Contact;
