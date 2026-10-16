import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { Approach, Experience, Introduction, WorkIntroduction } from "@/components/editorial";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { Contact, Footer } from "@/components/contact";

export default function Home() {
  return <><Navigation/><main id="conteudo"><Hero/><Introduction/><WorkIntroduction/><Projects/><Experience/><Services/><Approach/><Testimonials/><Contact/></main><Footer/></>;
}
