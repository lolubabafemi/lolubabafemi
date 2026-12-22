import { motion } from "motion/react"
import Image from "next/image"
import Link from "next/link"

export const Footer = () => {


  const footerlinks = [
    {
      title: "Github", link: "https://github.com/lolubabafemi", image: "https://cdn.simpleicons.org/github/d1d1d1"
    },
    {
      title: "Mail", link: "mailto:od.babafemi@gmail.com", image: "https://cdn.simpleicons.org/gmail/d1d1d1"
    },
    {
      title: "Telegram", link: "https://t.me/fessor_lolu/", image: "https://cdn.simpleicons.org/telegram/d1d1d1"
    }
  ]

  return (
    <footer className="w-full py-4 px-4 lg:py-[80px] border-t border-gray-500 bg-background">
      <div className="max-w-[1200px] w-full hidden lg:flex flex-col gap-8 mx-auto items-center text-primary">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center w-fit mx-auto text-center gap-8 h-8">
          {footerlinks.map((links, index) => (
            <div key={index}>
              <Link  href={links.link} className="flex flex-col gap-3 border-b-transparent border-b  pb-4 hover:border-b-8 transition-all relative">
                <img alt="" src={links.image} className="items-center object-contain justify-between h-6 hover:" />
              </Link>
            </div>

          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-b border-gray-500 w-[50%]" />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center flex gap-2 text-sm">
          &copy;{new Date().getFullYear()}
          <h3 className="text-sm">Omololu Babafemi</h3>
        </motion.div>
      </div>


      {/* small screen */}
      <div className="w-full flex justify-between lg:hidden flex-row gap-8 mx-auto text-primary">
        <div className="flex flex-col text-left gap-1">
          {footerlinks.map((links, index) => (
            <Link key={index} href={links.link} className="flex flex-col border-b-transparent border-b hover:border-b-8 transition-all">
              <p>{links.title}</p>
            </Link>
          ))}
        </div>
        <div className="text-right font-bold flex flex-col-reverse gap-1">
          &copy;{new Date().getFullYear()}
          <h3 className="font-bold ">Omololu Babafemi</h3>
        </div>
      </div>
    </footer>
  )
}