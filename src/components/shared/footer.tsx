import Link from "next/link"

export const Footer = () => {


  const footerlinks = [
    {
      title: "Github", link: "https://github.com/", image: "https://cdn.simpleicons.org/github/f8520e"
    },
    {
      title: "Mail", link: "mailto:od.babafemi@gmail.com", image: "https://cdn.simpleicons.org/gmail/f8520e"
    },
    {
      title: "Telegram", link: "https://t.me/fessor_lolu/", image: "https://cdn.simpleicons.org/telegram/f8520e"
    }
  ]

  return (
    <footer className="w-full py-4 px-4 lg:py-[80px] bg-hero">
      <div className="max-w-[1200px] w-full hidden lg:flex flex-col gap-8 mx-auto items-center text-primary">
        <div className="flex items-center w-fit mx-auto text-center gap-8 h-8">
          {footerlinks.map((links, index) => (
            <Link key={index} href={links.link} className="flex flex-col gap-3 border-b-transparent border-b  pb-4 hover:border-b-8 transition-all">
              <img  src={links.image} className="items-center justify-between h-6 hover:" />
            </Link>
          ))}
        </div>
        <div className="border-b border-b-primary w-[50%]"/>
        <div className="text-center flex gap-3">
          &copy;{new Date().getFullYear()}
          <h3>Omololu Babafemi</h3>
        </div>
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
        <div className="text-right flex flex-col-reverse gap-1">
          &copy;{new Date().getFullYear()}
          <h3>Omololu Babafemi</h3>
        </div>
      </div>
    </footer>
  )
}