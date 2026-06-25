'use client'
import React, {useEffect, useState} from "react";
import {fetchAboutData} from "@/apiData/api";
import AboutSkeleton from "@/skeleton/aboutSkeleton";
import SafeHTML from "../../../lib/safeHtml";

export default function AboutSection() {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAboutData()
            .then((res) => {
                setData(res);
            })
            .catch((err) => {
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) return <AboutSkeleton/>;
    if (error) return <p>{error}</p>;
    return (
        <section id="about" className="relative z-10 py-24 lg:py-32">
            <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 items-start">
                    {/* Left - Text */}
                    <div>
                        <div className="section-heading reveal-text">
                            <p className="section-eyebrow">Who I Am</p>
                            <h2 className="section-title">About Me</h2>
                            <div className="section-line"/>
                        </div>
                        <div className="mt-8 space-y-4 reveal-text">
                            {data.description?.map((paragraph, index) => {
                                if (index === 0) {
                                    return (
                                        <SafeHTML
                                            key={index}
                                            className="text-base text-[#8a8a8a] leading-relaxed"
                                            content={`
										<strong class="text-[#e8e6e1]">
																					${paragraph}

										</strong>
										`}
                                        />
                                    );
                                }
								if (index === 1) {
                                    return (
                                        <SafeHTML
                                            key={index}
                                            className="text-base text-[#8a8a8a] leading-relaxed"
                                            content={`
										<strong class="text-[#e8e6e1]">
											My Approach:
										</strong>
											${paragraph}
										`}
                                        />
                                    );
                                }
                                if (index === 2) {

                                    const updatedParagraph = paragraph.replace(
                                        "full-stack applications using React, Next.js, and nodejs",
                                        `<strong class="text-[#e8e6e1]">
			full-stack applications using React, Next.js, and nodejs
		</strong>`

                                    )
										.replace("JavaScript frameworks", `<strong class="text-[#e8e6e1]">
		JavaScript frameworks
	</strong>`)
										.replace("AI capabilities", `<strong class="text-[#e8e6e1]">AI capabilities</strong>`)
.replace("LangChain", `<strong class="text-[#e8e6e1]">LangChain</strong>`);

                                    return (
                                        <SafeHTML
                                            key={index}
                                            className="text-base text-[#8a8a8a] leading-relaxed"
                                            content={`
				<strong class="text-[#e8e6e1]">
					What I Do:
				</strong>
				${updatedParagraph}
			`}
                                        />
                                    );
                                }
                            })}
                        </div>
                    </div>

                    {/* Right - Stats */}
                    <div className="grid grid-cols-2 gap-6 reveal-grid">
                        <div className="reveal-item card-base flex flex-col items-center text-center">
              <span className="stat-number text-4xl sm:text-5xl font-bold text-[#f3f0e7]" data-target="3">
                0
              </span>
                            <span
                                className="text-xs uppercase tracking-wider text-[#8a8a8a] mt-2">Years Experience</span>
                        </div>
                        <div className="reveal-item card-base flex flex-col items-center text-center">
              <span className="stat-number text-4xl sm:text-5xl font-bold text-[#f3f0e7]" data-target="15">
                0
              </span>
                            <span className="text-xs uppercase tracking-wider text-[#8a8a8a] mt-2">Projects</span>
                        </div>
                        <div className="reveal-item card-base flex flex-col items-center text-center">
              <span className="stat-number text-4xl sm:text-5xl font-bold text-[#f3f0e7]" data-target="5">
                0
              </span>
                            <span className="text-xs uppercase tracking-wider text-[#8a8a8a] mt-2">Certifications</span>
                        </div>
                        <div className="reveal-item card-base flex flex-col items-center text-center">
              <span className="stat-number text-4xl sm:text-5xl font-bold text-[#f3f0e7]" data-target="100">
                0
              </span>
                            <span className="text-xs uppercase tracking-wider text-[#8a8a8a] mt-2">Commitment</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
