import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Briefcase,
  Cpu,
  Stethoscope,
  BookOpen,
  Building2,
  School,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";

const Programs = () => {
  const faculties = [
    {
      id: "business",
      name: "Business & Management",
      banner: "/images/2gal.jpg",
      icon: <Briefcase className="h-6 w-6 text-primary" />,
      programs: [
        {
          title: "Bachelor of Business Administration",
          duration: "4 years",
          type: "Undergraduate",
          description:
            "Comprehensive business education covering management, marketing, finance, and entrepreneurship.",
        },
        {
          title: "Master of Business Administration (FST)",
          duration: "2 years",
          type: "Graduate",
          description:
            "Advanced business degree for aspiring leaders and managers.",
        },
      ],
    },
    {
      id: "engineering",
      name: "Engineering & Technology",
      banner: "/images/1gal.jpg",
      icon: <Cpu className="h-6 w-6 text-primary" />,
      programs: [
        {
          title: "Civil Engineering",
          duration: "5 years",
          type: "Undergraduate",
          description:
            "Design and construction of infrastructure, buildings, and public works.",
        },
        {
          title: "Electrical Engineering",
          duration: "5 years",
          type: "Undergraduate",
          description:
            "Study of electrical systems, power generation, and electronics.",
        },
        {
          title: "Computer Science",
          duration: "4 years",
          type: "Undergraduate",
          description:
            "Software development, algorithms, data structures, and computing systems.",
        },
      ],
    },
    {
      id: "health",
      name: "Health Sciences",
      banner: "/images/3gal.jpg",
      icon: <Stethoscope className="h-6 w-6 text-primary" />,
      programs: [
        {
          title: "Nursing",
          duration: "4 years",
          type: "Undergraduate",
          description:
            "Comprehensive nursing education preparing healthcare professionals.",
        },
        {
          title: "Public Health",
          duration: "2 years",
          type: "Graduate",
          description:
            "Master's program focusing on community health and disease prevention.",
        },
      ],
    },
    {
      id: "arts",
      name: "Liberal Arts & Humanities",
      banner: "/images/3gal.jpg",
      icon: <BookOpen className="h-6 w-6 text-primary" />,
      programs: [
        {
          title: "English Literature",
          duration: "4 years",
          type: "Undergraduate",
          description:
            "Study of literature, critical analysis, and creative writing.",
        },
        {
          title: "Psychology",
          duration: "4 years",
          type: "Undergraduate",
          description:
            "Understanding human behavior, mental processes, and counseling.",
        },
        {
          title: "Communication Studies",
          duration: "4 years",
          type: "Undergraduate",
          description:
            "Media, journalism, public relations, and digital communication.",
        },
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">

        {/* HERO WITH PREMIUM IMAGE */}
        <section className="relative h-[60vh] overflow-hidden">
          <img
            src="/images/campus.jpg"
            className="absolute inset-0 h-full w-full object-cover brightness-[0.5]"
          />
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl font-bold lg:text-6xl"
            >
              Academic Programs
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="mt-4 max-w-2xl text-lg text-white/90"
            >
              Discover diverse undergraduate and graduate programs designed for your success
            </motion.p>
          </div>
        </section>

        {/* TABS WITH FACULTY BANNERS */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <Tabs defaultValue="business" className="w-full">
              <TabsList className="mb-8 flex flex-wrap justify-start gap-3 bg-transparent">
                {faculties.map((faculty) => (
                  <TabsTrigger
                    key={faculty.id}
                    value={faculty.id}
                    className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white shadow-sm px-4 py-2 rounded-xl transition-all hover:scale-105"
                  >
                    {faculty.icon}
                    {faculty.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {faculties.map((faculty) => (
                <TabsContent key={faculty.id} value={faculty.id} className="mt-10">
                  {/* Faculty Banner */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="rounded-xl overflow-hidden h-[250px] mb-12 shadow-lg hover:shadow-2xl transition-all"
                  >
                    <img
                      src={faculty.banner}
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>

                  <h2 className="mb-6 text-3xl font-bold">{faculty.name}</h2>

                  <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {faculty.programs.map((program, index) => (
                      <Card
                        key={index}
                        className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                      >
                        <CardHeader>
                          <div className="mb-3 flex items-center gap-2">
                            <Badge variant="secondary">{program.type}</Badge>
                            <span className="text-sm text-muted-foreground">
                              {program.duration}
                            </span>
                          </div>
                          <CardTitle>{program.title}</CardTitle>
                          <CardDescription>
                            {program.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            For more information about admission requirements and curriculum, 
                            please contact our admissions office.
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* FEATURES */}
        <section className="bg-gradient-to-b from-primary/10 to-transparent py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-10">Program Features</h2>

            <div className="grid gap-10 md:grid-cols-3">
              <div className="space-y-3 hover:scale-105 transition-all">
                <Star className="mx-auto h-10 w-10 text-primary" />
                <div className="text-4xl font-bold text-primary">95%</div>
                <h3 className="font-semibold">Employment Rate</h3>
                <p className="text-sm text-muted-foreground">
                  Our graduates secure employment within 6 months of graduation.
                </p>
              </div>

              <div className="space-y-3 hover:scale-105 transition-all">
                <School className="mx-auto h-10 w-10 text-accent" />
                <div className="text-4xl font-bold text-accent">20:1</div>
                <h3 className="font-semibold">Student-Faculty Ratio</h3>
                <p className="text-sm text-muted-foreground">
                  Small class sizes ensure personalized attention and mentorship.
                </p>
              </div>

              <div className="space-y-3 hover:scale-105 transition-all">
                <Building2 className="mx-auto h-10 w-10 text-yellow-500" />
                <div className="text-4xl font-bold text-yellow-500">50+</div>
                <h3 className="font-semibold">Degree Programs</h3>
                <p className="text-sm text-muted-foreground">
                  Wide range of programs across multiple disciplines.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default Programs;
