import { link } from "fs"
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import {works_img} from "../../../public/images";

interface WorksProps {
  title: string;
  description: string;
  link: string;
  image: string  // ✅ better typing
}

export const Works = ({ title, description, link, image }: WorksProps) => {
  return (
    <Link href={link} target="_blank">
      <div className="w-full max-w-[250px] lg:max-w-[300px] rounded-2xl overflow-auto gap-3 flex flex-col bg-white">
        <Image
          src={image || works_img} // ✅ fallback
          fill
          alt={title}
          className="w-full mx-auto object-cover h-[200px]"
          
        />
        <div className="p-4 flex flex-col gap-2 overflow-ellipsis">
          <h2 className="font-bold text-primary">{title}</h2>
          <p className="line-clamp-3 hover:line-clamp-none text-[14px]">{description}</p>
        </div>
      </div>
    </Link>
  );
};
