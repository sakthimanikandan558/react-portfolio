import HeroImg from "@/assets/images/hero.jpg";

export default function About() {
  return (
    <>
      <section id="about" className="py-8 md:py-16 text-white bg-[#04081A]">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-10">
          <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white">
            I build practical software for complex, real-world work.
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-16">
            <div className="relative mb-6 sm:mb-0">
              <div className="bg-linear-to-b aspect-76/59 relative rounded-2xl p-px from-zinc-300 to-transparent">
                <img
                  src={HeroImg}
                  className="rounded-[15px] shadow block"
                  alt="Sakthi Manikandan - Full Stack Developer"
                  width={1207}
                  height={929}
                />
              </div>
            </div>

            <div className="relative space-y-4">
              <p className="text-white">
                I&apos;m Sakthi Manikandan A, a full-stack developer with more than
                2.5 years of experience turning business needs into dependable web
                products. My work spans fleet operations, employee recognition, and
                the internal systems that keep teams moving.
              </p>
              <p className="text-white">
                I do most of my backend work with{" "}
                <span className="font-bold text-white">
                  PHP, Laravel, Filament, and REST APIs
                </span>
                . On the frontend, I build with React, JavaScript, Redux, and
                Tailwind CSS. PostgreSQL and Redis help me support applications
                that are both maintainable and responsive.
              </p>
              <p className="text-white">
                I currently work as a Software Developer at{" "}
                <span className="font-bold text-white">
                  Pranion Technology Ventures Private Limited
                </span>
                , where I contribute across Amaze, Kalyan CLAP, and Camino—from
                fleet and ERP workflows to recognition features and team operations.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-blue-500 pl-4">
                  <p className="text-white">
                    My Computer Science and Engineering degree from P.S.R.
                    Engineering College gave me a strong foundation for the work I
                    enjoy most: simplifying processes, connecting services, and
                    building useful experiences for people.
                  </p>

                  <div className="mt-6 space-y-3">
                    <cite className="block font-medium text-white">
                      Sakthi Manikandan A
                    </cite>
                    <div className="flex items-center gap-2">
                      <span className="text-blue-400 font-semibold">Software Developer</span>
                      <span className="text-gray-400">@ Pranion Technology</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <span>📍 Sivakasi, Tamil Nadu, India</span>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
