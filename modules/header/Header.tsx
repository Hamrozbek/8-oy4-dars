import { ExitIcon, PhoneIcon, SearchIcon, ShopIcon } from "@/assets/icons"
import Image from "next/image"
import Link from "next/link"

const Header = () => {
  return (
    <header>
      <div className="bg-[#000] py-[15px]">
        <div className="containers flex justify-between items-center">
          <div className="flex items-center gap-[10px]">
            <Link className="text-white flex gap-[15px] items-center text-[12px]" href={"tel:88121234567"}><PhoneIcon /> 8 (812) 123-45-67</Link>
            <p className="text-white text-[12px]"> | Работаем 7 дней в неделю | 9:00 — 18:00  </p>
          </div>
          <div className="text-white text-[12px]">
            <Link className="flex gap-[10px] items-center" href={"#"}><ExitIcon /> Войти / Регистрация</Link>
          </div>
        </div>
      </div>
      <div className="bg-[#0F0F0F]">
        <div className="containers flex justify-between items-center">
          <Link href={"/"}>
            <Image className="w-[104px] h-[49px]" src={"/logo.svg"} alt="logo img" width={104} height={49} priority />
          </Link>
          <div className="flex items-center gap-[60px]">
            <nav className="flex items-center">
              <Link className="uppercase text-[14px] py-[31px] px-[20px] text-[#969696] hover:bg-[#1F1F1F] hover:text-white duration-300" href={"/favorites"}>Понравилось</Link>
              <Link className="uppercase text-[14px] py-[31px] px-[20px] text-[#969696] hover:bg-[#1F1F1F] hover:text-white duration-300" href={"/private"}>личный кабинет</Link>
              <Link className="uppercase text-[14px] py-[31px] px-[20px] text-[#969696] hover:bg-[#1F1F1F] hover:text-white duration-300" href={"/settings"}>настройки</Link>
            </nav>
            <div className="flex gap-[40px] itmes-center">
              <ShopIcon />
              <SearchIcon />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
