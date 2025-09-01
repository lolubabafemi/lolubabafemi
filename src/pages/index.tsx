import Image from "next/image";
import { Geist, Geist_Mono, VT323 } from "next/font/google";
import Head from "next/head";
import { Navbar } from "@/components/shared/navbar";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/shared/footer";
import { ArrowBigDown, ArrowBigRight, ArrowBigRightDash, ArrowDownRightIcon, ArrowRightIcon, ClockArrowUp, ImageDown, PointerIcon } from "lucide-react";
import Seo from "@/components/shared/seo";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/my-ui/loader";
import { title } from "process";
import { div } from "framer-motion/client";
import { Works } from "@/components/my-ui/worksCard";
import { works } from "@/lib/works";
import { motion } from "motion/react"
import { useEffect, useState } from "react";
import { ContactPage } from "@/components/shared/contact";
import { TitleCard } from "@/components/my-ui/title";
import { once } from "events";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



const stacks = [
  "Typescript", "ReactJS", "NextJS", "Tailwindcss", "Javascript", "Postman", "git",
]


export default function Home() {

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);


  // if (isLoading) {
  //   return <Loader />
  // }

  return (
    <div className={cn("w-full bg-background text-foreground flex flex-col min-h-screen overflow-x-hidden", geistSans.className)}>
      <Seo />
      <Navbar />
      <motion.div className="flex flex-1 bg-background flex-col gap-[100px]">
        <motion.div

          className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center  lg:h-[800px]">
          <div className="flex flex-col text-center lg:text-left gap-5 w-full">
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className={cn("font-bold text-3xl lg:text-8xl max-sm:mt-6 text-primary hover:cursor-pointer transition-all", geistSans.className)}>Front-end Developer</motion.h1>
            <p className="text-xl">
              I love to code beautiful, solid <span className="text-white font-bold">front-end applications</span> with great User Experience.
            </p>
          </div>
          <Image
            src={"/images/dev-img.png"} alt={""}
            width={300}
            height={200} />
        </motion.div>


        {/* ABOUT SECTION */}
        <div className="max-w-[1200px] items-center w-full flex mx-auto">
          <motion.div className="flex flex-col gap-5 lg:flex-row mx-auto items-center justify-between w-full">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-primary font-black flex flex-col-reverse lg:flex-row items-center lg:gap-10 pb-5 lg:w-[45%] border-b">
              <ArrowBigRight className="hidden lg:flex" /> <ArrowBigDown className="flex lg:hidden" /><p className="text-center mx-auto">about me</p>
            </motion.div>
            <div className="flex w-full px-4 lg:w-[500px] flex-col-reverse lg:flex-col gap-5 border-primary">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}>
                <Image
                  src={"/images/about-image.jpg"}
                  alt={""}
                  width={500}
                  height={200}
                  className="border border-white" />
              </motion.div>
              <motion.div className="flex  flex-col gap-5">
                <motion.h3
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="text-primary max-sm:text-center font-bold text-2xl">Omololu Babafemi</motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="max-sm:text-justify">
                  I'm a software engineer specializing in building web applications. I'm eager to learn and grow in a collaborative environment. Passionate about building clean, user-friendly applications and committed to expanding technical skills through hands-on projects and continuous learning.
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* STACKS SECTION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ staggerChildren: 0.1 }}
          // viewport={{ once: true }}
          className="w-full lg:max-w-[1200px] px-5 items-center py-2 lg:py-[100px] mx-auto">
          <div className="mx-auto w-fit flex items-center flex-wrap gap-5">
            {stacks.map((stacks, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.4 }}>
                <Button variant={"elevated"}>
                  {stacks}
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>



        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ staggerChildren: 0.1 }}
          // viewport={{ once: true }}
           className="w-full lg:max-w-[1200px] mb-5 flex flex-col gap-5 px-5 items-center py-5 mx-auto">
          <TitleCard title="Selected Works" />
          <motion.div
            className="flex flex-wrap gap-10 mx-auto justify-center">
            {works.map((works, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8, delay: index * 0.1 }}>
                <Works link={works.link} title={works.title} description={works.Description} image={works.image} />

              </motion.div>
            ))}
          </motion.div>
        </motion.div>


      </motion.div>
      <ContactPage />
      <Footer />
    </div>

  );
}
