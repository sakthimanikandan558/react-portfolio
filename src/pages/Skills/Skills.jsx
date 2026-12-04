import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import IconCloudDemo from "@/components/globe";
import {
  Code2,
  Database,
  Layout,
  Server,
  Plug,
  Wrench,
  Mail,
  Shield,
  Clock,
  ListOrdered,
  MonitorSmartphone,
  FileText,
  Car,
  Calculator,
} from "lucide-react";
import {
  FaReact,
  FaLaravel,
  FaPhp,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaLinux,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiPostgresql,
  SiRedux,
  SiPostman,
  SiJavascript,
  SiRedis,
  SiBitbucket,
  SiLivewire,
  SiGooglemaps,
  SiRazorpay,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { VscServerProcess } from "react-icons/vsc";

const SkillCard = ({ icon: Icon, title, skills, color }) => (
  <Card className="group relative overflow-hidden bg-gray-900/80 border-gray-700 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(100,100,255,0.1)] to-transparent group-hover:via-[rgba(100,100,255,0.2)] animate-shimmer"></div>
    <CardContent className="p-6 relative z-10">
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`p-3 rounded-xl bg-gray-800/50 ${color} group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          {title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge
            key={index}
            variant="outline"
            className="group/badge relative bg-gray-800/50 hover:bg-gray-700/80 text-gray-100 border-gray-600 flex items-center gap-2 py-2 px-3 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span className="transform group-hover/badge:scale-110 transition-transform duration-300">
              {skill.icon}
            </span>
            <span className="font-medium">{skill.name}</span>
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
);

const SkillsSection = () => {
  const skillCategories = [
    {
      icon: Server,
      title: "Backend",
      color: "text-red-400",
      skills: [
        { name: "PHP", icon: <FaPhp className="w-4 h-4 text-[#777BB4]" /> },
        {
          name: "Laravel",
          icon: <FaLaravel className="w-4 h-4 text-[#FF2D20]" />,
        },
        {
          name: "RESTful APIs",
          icon: <Server className="w-4 h-4 text-[#00D9FF]" />,
        },
        {
          name: "Eloquent ORM",
          icon: <Database className="w-4 h-4 text-[#FF2D20]" />,
        },
        {
          name: "Filament",
          icon: <Layout className="w-4 h-4 text-[#FDAE4B]" />,
        },
      ],
    },
    {
      icon: Code2,
      title: "Frontend",
      color: "text-blue-400",
      skills: [
        { name: "React.js", icon: <FaReact className="w-4 h-4 text-[#61DAFB]" /> },
        {
          name: "JavaScript",
          icon: <SiJavascript className="w-4 h-4 text-[#F7DF1E]" />,
        },
        {
          name: "Redux",
          icon: <SiRedux className="w-4 h-4 text-[#764ABC]" />,
        },
        {
          name: "Livewire",
          icon: <SiLivewire className="w-4 h-4 text-[#FB70A9]" />,
        },
        {
          name: "HTML5",
          icon: <FaHtml5 className="w-4 h-4 text-[#E34F26]" />,
        },
        {
          name: "CSS3",
          icon: <FaCss3Alt className="w-4 h-4 text-[#1572B6]" />,
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss className="w-4 h-4 text-[#38B2AC]" />,
        },
      ],
    },
    {
      icon: Database,
      title: "Database & Caching",
      color: "text-green-400",
      skills: [
        {
          name: "PostgreSQL",
          icon: <SiPostgresql className="w-4 h-4 text-[#336791]" />,
        },
        {
          name: "Redis",
          icon: <SiRedis className="w-4 h-4 text-[#DC382D]" />,
        },
      ],
    },
    {
      icon: Plug,
      title: "Integrations",
      color: "text-cyan-400",
      skills: [
        {
          name: "Google Maps API",
          icon: <SiGooglemaps className="w-4 h-4 text-[#4285F4]" />,
        },
        {
          name: "Razorpay",
          icon: <SiRazorpay className="w-4 h-4 text-[#0C2451]" />,
        },
        {
          name: "Tally",
          icon: <Calculator className="w-4 h-4 text-[#38B2AC]" />,
        },
        {
          name: "Parivahan",
          icon: <Car className="w-4 h-4 text-[#60A5FA]" />,
        },
        {
          name: "e-Invoicing",
          icon: <FileText className="w-4 h-4 text-[#F59E0B]" />,
        },
        {
          name: "Email and SMS",
          icon: <Mail className="w-4 h-4 text-[#A78BFA]" />,
        },
      ],
    },
    {
      icon: Wrench,
      title: "Tools & Platforms",
      color: "text-purple-400",
      skills: [
        { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
        {
          name: "Bitbucket",
          icon: <SiBitbucket className="w-4 h-4 text-[#2684FF]" />,
        },
        {
          name: "Postman",
          icon: <SiPostman className="w-4 h-4 text-[#FF6C37]" />,
        },
        {
          name: "DBeaver",
          icon: <Database className="w-4 h-4 text-[#382923]" />,
        },
        {
          name: "Apache Superset",
          icon: <Layout className="w-4 h-4 text-[#20A6C9]" />,
        },
        {
          name: "VS Code",
          icon: <TbBrandVscode className="w-4 h-4 text-[#007ACC]" />,
        },
        {
          name: "Cursor",
          icon: <Code2 className="w-4 h-4 text-[#A78BFA]" />,
        },
        {
          name: "Linux",
          icon: <FaLinux className="w-4 h-4 text-[#FCC624]" />,
        },
        {
          name: "Teleport",
          icon: <VscServerProcess className="w-4 h-4 text-[#5B4BFF]" />,
        },
      ],
    },
    {
      icon: Shield,
      title: "Additional",
      color: "text-yellow-400",
      skills: [
        {
          name: "Laravel Reverb",
          icon: <Server className="w-4 h-4 text-[#FF2D20]" />,
        },
        {
          name: "Queues",
          icon: <ListOrdered className="w-4 h-4 text-[#38B2AC]" />,
        },
        {
          name: "Scheduled Tasks",
          icon: <Clock className="w-4 h-4 text-[#60A5FA]" />,
        },
        {
          name: "Role-Based Access Control",
          icon: <Shield className="w-4 h-4 text-[#F59E0B]" />,
        },
        {
          name: "Responsive Web Design",
          icon: <MonitorSmartphone className="w-4 h-4 text-[#A78BFA]" />,
        },
      ],
    },
  ];

  return (
    <main className="pt-0 text-white bg-[#04081A] relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>

      <section className="container mx-auto px-4 py-10 md:py-12 relative z-10">
        <div className="text-center mb-4">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent mb-3">
            Tools I Work With
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A practical toolkit for building end-to-end products, connecting services, and keeping everyday workflows dependable.
          </p>
        </div>
        <div className="flex justify-center items-center">
          <IconCloudDemo />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              color={category.color}
            />
          ))}
        </div>
      </section>
      <style>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .bg-grid-pattern {
          background-image: linear-gradient(
              to right,
              rgba(100, 100, 255, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(100, 100, 255, 0.1) 1px,
              transparent 1px
            );
          background-size: 30px 30px;
        }
      `}</style>
    </main>
  );
};

export default SkillsSection;
