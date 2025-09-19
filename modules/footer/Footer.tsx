import Link from "next/link"

const Footer = () => {
  return (
      <footer>
        <div className="footer-img pt-[80px] pb-[100px]">
          <div className="containers flex justify-between">
            <div className="text-white w-[350px]">
              <h3 className="text-[24px] pb-[30px] uppercase">О магазине</h3>
              <p className="text-[14px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper viverra nunc cursus tortor lectus nunc nulla nibh. Egestas amet consectetur vel vitae aliquam dictum suspendisse. Lobortis eget consequat, tellus et et sed turpis. Pretium quisque vitae, amet, porttitor odio ultricies massa pharetra leo. Et ipsum urna fames in sit mi ultrices nisi, nunc.</p>
            </div>
            <div className="w-[330px]">
              <h3 className="text-[24px] pb-[30px] uppercase text-white">Категории</h3>
              <div className="flex flex-wrap justify-between gap-6">
                <button className="bg-[#0F0F0F] text-[#D0D0D0] py-[10px] px-[20px]">часы</button>
                <button className="bg-[#0F0F0F] text-[#D0D0D0] py-[10px] px-[20px]">браслеты</button>
                <button className="bg-[#0F0F0F] text-[#D0D0D0] py-[10px] px-[20px]">ремни</button>
                <button className="bg-[#0F0F0F] text-[#D0D0D0] py-[10px] px-[20px]">ювелирные изделия</button>
                <button className="bg-[#0F0F0F] text-[#D0D0D0] py-[10px] px-[20px]">запонки</button>
              </div>
            </div>
            <div className="w-[400px]">
              <h3 className="text-[24px] pb-[30px] uppercase text-white">РАссылка</h3>
              <p className="text-[#FFFFFF] text-[14px] pb-[30px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper viverra nunc cursus tortor lectus nunc nulla nibh.</p>
              <div>
                <input className="py-[10px] px-[15px] bg-[#FFFFFF66] outline-none text-white" type="text" placeholder="Ваша почта" />
                <button className="py-[10px] px-[15px] bg-[#0F0F0F] text-white">ПОДПИСАТЬСЯ</button>
              </div>
            </div>
          </div>
        </div>
        <div className="py-[17px] bg-[#0F0F0F]">
          <div className="containers flex justify-between items-center">
            <p className="text-[#D0D0D0] text-[12px]">© 2020 Все права защищены</p>
            <Link className="text-[#D0D0D0]" href={"#"}>Сделано Figma.info</Link>
          </div>
        </div>
      </footer>
  )
}

export default Footer
