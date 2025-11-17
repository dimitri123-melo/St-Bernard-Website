
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface ProgramCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
}

const ProgramCard = ({ title, description, icon: Icon, link }: ProgramCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        whileHover={{ rotateX: 5, rotateY: -5, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 150, damping: 10 }}
        className="
          relative group 
          rounded-2xl p-[2px]
          bg-gradient-to-br from-primary/40 via-primary/20 to-transparent
          hover:from-primary/60 hover:via-primary/30 hover:to-primary/10
          transition-all duration-500
        "
      >
        <Card
          className="
            relative rounded-2xl backdrop-blur-md bg-background/80
            shadow-sm border border-primary/10 transition-all duration-300
            group-hover:shadow-xl group-hover:border-primary/30
          "
        >
          <div
            className="
              pointer-events-none absolute inset-0 rounded-2xl 
              opacity-0 group-hover:opacity-10 
              bg-gradient-to-br from-white/20 to-transparent
              transition-opacity duration-500
            "
          />

          <CardHeader>
            {/* ICON WITH GLOW */}
            <div
              className="
                mb-5 flex h-14 w-14 items-center justify-center 
                rounded-xl bg-primary/10 text-primary shadow 
                transition-all duration-500
                group-hover:bg-primary group-hover:text-primary-foreground
                group-hover:shadow-primary/40
                group-hover:scale-110
              "
            >
              <Icon className="h-7 w-7 transition-transform duration-500 group-hover:rotate-3" />
            </div>

            {/* TITLE */}
            <CardTitle
              className="
                text-xl font-semibold tracking-wide 
                transition-all duration-300 
                group-hover:text-primary
              "
            >
              {title}
            </CardTitle>

            {/* DESCRIPTION */}
            <CardDescription
              className="
                text-sm leading-relaxed text-muted-foreground
                transition-all duration-300 
                group-hover:text-foreground/80
              "
            >
              {description}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {/* LINK BUTTON */}
            <Button
              variant="link"
              className="
                p-0 text-primary font-medium
                transition-all duration-300
                group-hover:underline group-hover:text-primary/90
              "
              asChild
            >
              <Link to={link}>Learn More →</Link>
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default ProgramCard;
