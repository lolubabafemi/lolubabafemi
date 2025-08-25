import { Footer } from "@/components/shared/footer"
import { Navbar } from "@/components/shared/navbar"
import Seo from "@/components/shared/seo";

const page = () => {
  return (
    <div>
      <Seo />
      <Navbar />
      <Footer />
    </div>
  )
}

export default page;