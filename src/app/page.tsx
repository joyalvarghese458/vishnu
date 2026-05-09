"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Award,
  Clock,
  Users,
  Sparkles,
  Layers,
  Palette,
  Camera,
  Film,
  ChevronUp,
  GraduationCap,
  MessageCircle,
  Briefcase,
} from "lucide-react";

// Custom hook for scroll animations
const useScrollAnimation = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  return { opacity, scale };
};

// Section wrapper with fade-in animation
const SectionWrapper = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

// Skill badge component
const SkillBadge = ({ name, icon: Icon }: { name: string; icon: any }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3, type: "spring" }}
      whileHover={{ scale: 1.05, backgroundColor: "#ef4444", transition: { duration: 0.2 } }}
      className="flex items-center gap-2 px-4 py-2 bg-zinc-900 rounded-full border border-zinc-800 hover:border-red-500 cursor-default"
    >
      <Icon className="w-4 h-4 text-red-500" />
      <span className="text-sm font-medium text-zinc-200">{name}</span>
    </motion.div>
  );
};

// Work experience card
const WorkCard = ({ title, company, period, description, isLast }: { title: string; company: string; period: string; description: string; isLast?: boolean }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.5, delay: isLast ? 0.2 : 0 }}
      whileHover={{ x: 8 }}
      className="relative pl-8 pb-8 border-l-2 border-zinc-800 hover:border-red-500 transition-colors duration-300"
    >
      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-zinc-800 border-2 border-red-500 group-hover:bg-red-500 transition-colors duration-300" />
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-r from-zinc-900 to-black p-5 rounded-xl border border-zinc-800 hover:border-red-500/30 transition-all duration-300"
      >
        <div className="flex flex-wrap justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <span className="text-sm text-red-500 font-mono">{period}</span>
        </div>
        <p className="text-red-400 font-medium mb-3">{company}</p>
        <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
      </motion.div>
    </motion.div>
  );
};

// Education card
const EducationCard = ({ degree, institution, period, score }: { degree: string; institution: string; period: string; score: string }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-gradient-to-br from-zinc-900/50 to-black p-5 rounded-xl border border-zinc-800 hover:border-red-500/50 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-red-500/10 rounded-lg">
          <GraduationCap className="w-5 h-5 text-red-500" />
        </div>
        <h3 className="text-lg font-bold text-white">{degree}</h3>
      </div>
      <p className="text-red-400 text-sm mb-1">{institution}</p>
      <div className="flex justify-between items-center mt-3 text-sm">
        <span className="text-zinc-500">{period}</span>
        <span className="text-zinc-400 font-mono">{score}</span>
      </div>
    </motion.div>
  );
};

// Language card
const LanguageCard = ({ language, level }: { language: string; level: string }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.03 }}
      className="text-center p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-red-500/50 transition-all duration-300"
    >
      <p className="text-lg font-bold text-white">{language}</p>
      <p className="text-xs text-red-500 mt-1">{level}</p>
    </motion.div>
  );
};

// Floating elements animation
const FloatingElement = ({ children, delay = 0, duration = 3 }: { children: React.ReactNode; delay?: number; duration?: number }) => {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
};

// Brush icon component
const Brush = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
    <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" />
  </svg>
);

// Instagram icon component (custom SVG)
const InstagramIcon = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

// LinkedIn icon component (custom SVG)
const LinkedInIcon = (props: any) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const { opacity, scale } = useScrollAnimation();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section with particles effect */}
      <motion.div style={{ opacity, scale }} className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-600/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <FloatingElement delay={0.5} duration={4}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="inline-block mb-6"
              >
                <div className="px-4 py-1.5 bg-red-500/10 rounded-full border border-red-500/30">
                  <span className="text-red-500 text-sm font-medium">VFX ARTIST</span>
                </div>
              </motion.div>
            </FloatingElement>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent"
            >
              Vishnu C S
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-zinc-400 text-lg max-w-2xl mx-auto mb-8"
            >
              Crafting cinematic visual effects with precision and artistry
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:vishnucsudheesh2001@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-red-500 rounded-full text-white font-medium hover:bg-red-600 transition-all duration-300 shadow-lg shadow-red-500/25"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/vishnucs2001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-zinc-900 rounded-full text-white font-medium hover:bg-zinc-800 transition-all duration-300 border border-zinc-700"
              >
                <LinkedInIcon className="w-4 h-4" />
                LinkedIn
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Contact Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="bg-zinc-900/50 backdrop-blur-sm border-y border-zinc-800 py-4"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-zinc-400">
            <motion.a 
              whileHover={{ x: 3, color: "#ef4444" }} 
              href="mailto:vishnucsudheesh2001@gmail.com"
              className="flex items-center gap-2 hover:text-red-500 transition-colors duration-300 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-red-500" />
              <span>vishnucsudheesh2001@gmail.com</span>
            </motion.a>
            <motion.a 
              whileHover={{ x: 3, color: "#ef4444" }} 
              href="tel:+919497663885"
              className="flex items-center gap-2 hover:text-red-500 transition-colors duration-300 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-red-500" />
              <span>+91 9497663885</span>
            </motion.a>
            <motion.a 
              whileHover={{ x: 3, color: "#ef4444" }} 
              href="https://wa.me/919497663885"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-red-500 transition-colors duration-300 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-red-500" />
              <span>WhatsApp</span>
            </motion.a>
            <motion.a 
              whileHover={{ x: 3, color: "#ef4444" }} 
              href="https://www.instagram.com/wishnu.c?igsh=MXZ6aHhsYjRtY3Uxdw=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-red-500 transition-colors duration-300 cursor-pointer"
            >
              <InstagramIcon className="w-4 h-4 text-red-500" />
              <span>Instagram</span>
            </motion.a>
            <motion.div whileHover={{ x: 3 }} className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>Chalakudy, Thrissur, Kerala</span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Overview Section */}
      <SectionWrapper className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">About</span> Me
            </h2>
            <div className="w-20 h-1 bg-red-500 mx-auto rounded-full" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-300 text-lg leading-relaxed text-center"
          >
            VFX Artist with experience in rotoscoping, paint & prep, camera tracking, and compositing. 
            Proficient in industry-standard software such as Nuke, Silhouette, and Maya. Strong collaborator 
            with proven ability to deliver high-quality visual effects within deadlines.
          </motion.p>
        </div>
      </SectionWrapper>

      {/* Skills Section */}
      <SectionWrapper className="container mx-auto px-4 py-20 bg-gradient-to-b from-zinc-900/30 to-transparent">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full" />
        </div>
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {[
            { name: "Nuke", icon: Film },
            { name: "Silhouette", icon: Palette },
            { name: "Maya", icon: Layers },
            { name: "Photoshop", icon: Camera },
            { name: "Illustrator", icon: Sparkles },
            { name: "Rotoscoping", icon: Users },
            { name: "Paint & Prep", icon: Brush },
            { name: "Camera Tracking", icon: Camera },
            { name: "Compositing", icon: Layers },
          ].map((skill, idx) => (
            <SkillBadge key={idx} name={skill.name} icon={skill.icon} />
          ))}
        </div>
      </SectionWrapper>

      {/* Work Experience Section */}
      <SectionWrapper className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Work <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto">
          <WorkCard
            title="VFX Artist"
            company="Silverbill VFX & Animation Studio Pvt Ltd"
            period="2025 - Present"
            description="Supported senior artists with key production tasks including rotoscoping and paint & prep. Successfully executed assigned VFX shots ensuring high-quality precision. Collaborated with cross-functional teams to streamline workflows."
          />
          <WorkCard
            title="VFX Artist Trainee"
            company="PixelFlix Media Pvt Ltd"
            period="2023 - 2024"
            description="Rotoscoping, Paint & Prep trained from industry professionals. Gained speed in sequence paint and rotoscoping. Practical experience with Nuke, Silhouette, and Photoshop."
          />
          <WorkCard
            title="Freelance Graphic Designer"
            company="Self-Employed"
            period="2022 - 2023"
            description="2 years of experience designing ID Cards, Education Brochures, Business Cards. Also specialized in 2.5D Modeling in Maya for printing purposes in glass cubes."
            isLast
          />
        </div>
      </SectionWrapper>

      {/* Education & Languages Row */}
      <SectionWrapper className="container mx-auto px-4 py-20 bg-gradient-to-t from-zinc-900/30 to-transparent">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-6 h-6 text-red-500" />
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>
            <div className="space-y-4">
              <EducationCard
                degree="Diploma in Animation & VFX"
                institution="Ozo School of Design"
                period="2020 - 2022"
                score=""
              />
              <EducationCard
                degree="Bachelor of Multimedia"
                institution="Nirmala College of Arts and Science"
                period="2018 - 2020"
                score="CGPA: 5.99"
              />
              <EducationCard
                degree="Higher Secondary School"
                institution="GHSS Kodakara"
                period="2016 - 2018"
                score="69%"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-6 h-6 text-red-500" />
              <h3 className="text-2xl font-bold text-white">Languages</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <LanguageCard language="Malayalam" level="Native" />
              <LanguageCard language="English" level="Fluent" />
              <LanguageCard language="Hindi" level="Professional" />
              <LanguageCard language="Tamil" level="Conversational" />
              <LanguageCard language="German" level="Basic" />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 py-16"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { number: "50+", label: "Projects Completed", icon: Award },
            { number: "5+", label: "Years Experience", icon: Clock },
            { number: "10+", label: "Happy Clients", icon: Users },
            { number: "24/7", label: "Support", icon: Sparkles },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="text-center p-6 bg-gradient-to-br from-zinc-900/50 to-black rounded-xl border border-zinc-800"
            >
              <stat.icon className="w-8 h-8 text-red-500 mx-auto mb-3" />
              <motion.p
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: idx * 0.1 + 0.3, type: "spring" }}
                className="text-3xl font-bold text-white"
              >
                {stat.number}
              </motion.p>
              <p className="text-zinc-500 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Work With Me section */}
      <SectionWrapper className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Work <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">With Me</span>
            </h2>
            <div className="w-20 h-1 bg-red-500 mx-auto rounded-full" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <p className="text-zinc-300 text-lg leading-relaxed mb-8">
              Let's bring your creative vision to life! I'm available for freelance projects, collaborations, 
              and full-time opportunities in VFX and graphic design.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/919497663885"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-green-600 rounded-full text-white font-medium hover:bg-green-700 transition-all duration-300 shadow-lg shadow-green-600/25"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Me
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.instagram.com/wishnu.c?igsh=MXZ6aHhsYjRtY3Uxdw=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg shadow-pink-600/25"
              >
                <InstagramIcon className="w-4 h-4" />
                Instagram
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:vishnucsudheesh2001@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-red-500 rounded-full text-white font-medium hover:bg-red-600 transition-all duration-300 shadow-lg shadow-red-500/25"
              >
                <Mail className="w-4 h-4" />
                Email Me
              </motion.a>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 bg-red-500 rounded-full shadow-lg shadow-red-500/25 z-50"
          >
            <ChevronUp className="w-5 h-5 text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
}