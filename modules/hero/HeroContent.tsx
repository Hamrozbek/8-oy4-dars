import Image from "next/image"
import { FC } from "react"

const HeroContent: FC<{ content: { description: string } }> = ({ content }) => {
  return (
    <section className="pt-[160px] pb-[154px] hero-secton">
      <div className="containers">
        <div className="w-[320px] h-[320px] mb-[80px] flex items-center justify-center border-[2px] border-white mx-auto">
          <Image className="w-[185px] h-[133px]" src={"/hero-text.svg"} alt="hero-img" width={185} height={133} />
        </div>
        <p className="text-white text-[16px] w-[730px] mx-auto uppercase text-center">{content.description}</p>
      </div>
    </section>
  )
}

export default HeroContent
