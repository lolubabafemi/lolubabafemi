import { link } from "fs"
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import { works_img } from "../../../public/images";

interface WorksProps {
  title: string;
  description: string;
  link: string;
  image: string  // ✅ better typing
}

export const Works = ({ title, description, link, image }: WorksProps) => {
  return (
    <Link href={link} target="_blank" className=" ">
      <div className="relative h-[300px] w-[300px] rounded-2xl flex flex-col  bg-transparent hover:bg-[#1a1a1a] transition-all duration-500 ease-in-out border-gray-600 border pb-4">
        <div className="relative h-1/2 overflow-clip ">
          <Image
            src={image || works_img} // ✅ fallback
            height={500}
            width={200}
            alt={title}
            className="w-full overflow-clip rounded-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-tranaparent to-white"></div>
        </div>


        <div className="p-4 flex flex-col gap-2 ">
          <h2 className="font-bold text-primary">{title}</h2>
          <p className="text-[14px] transition-all duration-1000">{description}</p>
        </div>
      </div>
    </Link>
  );
};
