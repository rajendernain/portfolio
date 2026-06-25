import React from 'react'
import HeroSection from './heroSection/HeroSection'
import AboutSection from './aboutSection/AboutSection'
import EducationSection from './educationSection/EducationSection';
import ProjectSection from './projectSection/ProjectSection';
import AchievementSection from '@/components/portfolio/achievementSection/AchievementSection';
import ServiceSection from '@/components/portfolio/serviceSection/ServiceSection';
import BlogSection from '@/components/portfolio/blogSection/BlogSection';
import ContactSection from './contactSection/ContactSection';
import CertificationSection from "@/components/portfolio/certificationSection/CertificationSection";
import ExperienceSection from "./experienceSection/ExperienceSection";
import ToolsSection from "@/components/portfolio/skillSection/tool_section";
import CustomCursor from "@/lib/customCursor";

export default  function PortfolioContent() {
  return (
	  <>
		  <div className="bg-gradient-layer" />
		  {/*<CustomCursor/>*/}
		  <main className="relative z-10">
			  <HeroSection />
			  <AboutSection />
			  {/*<SkillSection />*/}
			  <ToolsSection/>
			  <ExperienceSection />
			  <EducationSection />
			  <ProjectSection />
			  <CertificationSection />
			  <AchievementSection />
			  {/*<ServiceSection />*/}
			  {/*<BlogSection />*/}
			  <ContactSection />
		  </main>

	  </>
	);
}
