import Image from "next/image"

const Section = () => {
    return (
        <>
            <section>
                <div className="flex items-center">
                    <div className="w-[55%] py-[93px] bg-[#000000]">
                        <div className="containers">
                            <div className="text-center">
                                <h2 className="text-white text-[36px]">СЕЗОН 2020/21</h2>
                                <span className="inline-block w-[120px] border-[1px] border-white"></span>
                            </div>
                            <div className="flex gap-[40px]">
                                <div className="pt-[50px]">
                                    <div className="py-[30px] justify-center flex w-[200px] bg-[#191B1C]">
                                        <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                                    </div>
                                    <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                                    <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                                </div>
                                <div className="pt-[50px]">
                                    <div className="py-[30px] justify-center flex w-[200px] bg-[#191B1C]">
                                        <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                                    </div>
                                    <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                                    <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                                </div>
                                <div className="pt-[50px]">
                                    <div className="py-[30px] justify-center flex w-[200px] bg-[#191B1C]">
                                        <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                                    </div>
                                    <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                                    <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-[45%]">
                        <Image className="w-[880px] h-[664px] object-cover" src={"/katalog.png"} alt="img" width={880} height={800} />
                    </div>
                </div>
            </section>
            <section>
                <div className="flex">
                    <div className="w-[45%]">
                        <Image className="w-[650px] h-[550px] object-cover" src={"/kolleksiya.png"} alt="img" width={880} height={600} />
                    </div>
                    <div className="w-[55%] bg-[#000000] py-[80px] text-center">
                        <h2 className="uppercase text-[#FFFFFF] text-[36px]">коллекция 2018</h2>
                        <span className="w-[120px] border-[1px] border-white inline-block"></span>
                        <p className="text-[#FFFFFF] w-[471px] text-[14px] mx-auto py-[40px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non rutrum ornare ut mattis habitant dui arcu. Sagittis amet nunc ut neque quis nibh arcu. Vivamus vestibulum nisi et venenatis sed scelerisque magna consectetur. Amet convallis quis gravida facilisis vulputate. Faucibus facilisi habitasse ipsum interdum dictum aliquet. Velit quis ullamcorper pulvinar nulla malesuada integer. Aenean praesent viverra nulla nullam natoque volutpat curabitur auctor. Viverra viverra ullamcorper scelerisque risus dignissim egestas. Id aliquam a aliquam egestas leo orci pharetra sed diam. </p>
                        <button className="uppercase py-[12px] px-[28px] border-[1px] border-white text-white">посмотреть коллекцию</button>
                    </div>
                </div>
            </section>
            <section className="bg-[#000] py-[120px]">
                <div className="containers">
                    <div className="text-center">
                        <h3 className="text-[#FFFFFF] text-[36px] uppercase">новые поступления</h3>
                        <span className="w-[120px] border-[1px] border-white inline-block"></span>
                    </div>
                    <div className="flex flex-wrap justify-between">
                        <div className="pt-[50px]">
                            <div className="py-[35px] justify-center flex w-[250px] bg-[#191B1C]">
                                <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                            </div>
                            <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                            <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                        </div>
                        <div className="pt-[50px]">
                            <div className="py-[35px] justify-center flex w-[250px] bg-[#191B1C]">
                                <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                            </div>
                            <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                            <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                        </div>
                        <div className="pt-[50px]">
                            <div className="py-[35px] justify-center flex w-[250px] bg-[#191B1C]">
                                <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                            </div>
                            <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                            <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                        </div>
                        <div className="pt-[50px]">
                            <div className="py-[35px] justify-center flex w-[250px] bg-[#191B1C]">
                                <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                            </div>
                            <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                            <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                        </div>
                        <div className="pt-[50px]">
                            <div className="py-[35px] justify-center flex w-[250px] bg-[#191B1C]">
                                <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                            </div>
                            <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                            <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                        </div>
                        <div className="pt-[50px]">
                            <div className="py-[35px] justify-center flex w-[250px] bg-[#191B1C]">
                                <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                            </div>
                            <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                            <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                        </div>
                        <div className="pt-[50px]">
                            <div className="py-[35px] justify-center flex w-[250px] bg-[#191B1C]">
                                <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                            </div>
                            <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                            <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                        </div>
                        <div className="pt-[50px]">
                            <div className="py-[35px] justify-center flex w-[250px] bg-[#191B1C]">
                                <Image className="w-[215px] h-[214px]" src={"/soat.png"} alt="soat" width={215} height={214} />
                            </div>
                            <span className="pt-[25px] text-white text-[18px] inline-block">Louis XVI ATHOS</span>
                            <p className=" text-[16px] text-[#D0D0D0]">165 000 руб.  </p>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="bg-[#0F0F0F] pt-[60px] pb-[80px]">
                    <div className="containers">
                        <div className="text-center">
                            <h3 className="text-[#FFFFFF] text-[36px] pb-[30px] uppercase">наши бренды</h3>
                            <span className="w-[120px] border-[1px] border-white inline-block"></span>
                        </div>
                        <div className="flex justify-between pt-[30px]">
                            <Image className="w-[225px] h-[94px]" src={"/coco.svg"} alt="coco img" width={225} height={94} />
                            <Image className="w-[225px] h-[94px]" src={"/coco.svg"} alt="coco img" width={225} height={94} />
                            <Image className="w-[225px] h-[94px]" src={"/coco.svg"} alt="coco img" width={225} height={94} />
                            <Image className="w-[225px] h-[94px]" src={"/coco.svg"} alt="coco img" width={225} height={94} />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Section
