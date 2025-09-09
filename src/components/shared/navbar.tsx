
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet"

import Link from "next/link";
import { Button } from "../ui/button";
import { MenuIcon } from "lucide-react";

export const Navbar = () => {


  const SSnavButons = [
    {
      title: "My Resume", link: "/resume"
    },
    {
      title: "My Works", link: "/my-works"
    },
    {
      title: "Contact Me", link: "/contact"
    },
  ]

  const navButon = [
    {
      title: "Contact Me", link: "/my-works"
    },
  ]

  return (
    <main className="sticky top-0 z-20 backdrop-blur-xl py-6 px-8 w-full flex items-center">
      <div className="mx-auto w-full max-w-[1200px] flex justify-center items-center">
        <nav className="flex items-center justify-center">
          <Link
            href={"/"}>
            <div className="flex text-primary text-2xl font-bold hover:cursor-pointer">
              <h1 className="hidden lg:flex">OMOLOLU BABAFEMI</h1>
              <h1 className="flex lg:hidden">OB</h1>
            </div>
          </Link>
        </nav>

        <div className="hidden  gap-8">
          {navButon.map((buttons, index) => (
            <div key={index}>
              <Link href={buttons.link}>
                <Button variant={"elevated"}>
                  {buttons.title}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="hidden ">
          <Sheet>
            <SheetTrigger><MenuIcon className="text-primary" /></SheetTrigger>
            <SheetContent className="bg-white h-fit px-10 text-primary rounded pb-[100px]">
              <SheetHeader className="border-b">
              --
              </SheetHeader>
              <div className="flex flex-col gap-8">
                {SSnavButons.map((buttons, index) => (
                  <div key={index}>
                    <Link href={buttons.link}>
                      <button 
                        className="">
                        {buttons.title}
                      </button>
                    </Link>
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </main>
  )
}