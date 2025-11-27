function Footer() {
  return (
    <div className="h-screen  flex flex-col justify-between">
      <div className="pre-footer px-32 flex justify-between items-center">
        <div className="flex flex-col gap-2">
        <p className="text-3xl">Contact</p>
            <span className="flex items-center gap-5 border rounded-4xl p-3 px-5 bg-[#FAF8E1] h-14 w-[25vw]">
              <p><img height={25} width={25} src={"/footer/phone.png"} alt="" /></p>
              <p className="text-sm">+977 98123987</p>
            </span>
            <span className="flex items-center gap-5 border rounded-4xl p-3 px-5 bg-[#FAF8E1]  h-14 w-[25vw]">
              <p><img height={25} width={25} src={"/footer/message.png"} alt="" /></p>
              <p className="text-sm">info@yakDonuts.com</p>
            </span>
            <span className="flex items-center gap-5 border rounded-4xl p-3 px-5 bg-[#FAF8E1] h-14 w-[25vw] ">
              <p><img height={20} width={20} src={"/footer/dot.png"} alt="" /></p>
              <p className="text-sm">Namche Bazar, Solukhumbu, Nepal</p>
            </span>
        </div>
        <div>
        <p className="text-3xl">Follow us on</p>
            <span className="flex items-center justify-end gap-5">
              <p className="bg-[#FAF8E1] border p-5 rounded-full"><img height={25} width={25} src={"/footer/instagram.png"} alt="" /></p>
              <p className="bg-[#FAF8E1] border p-4 px-6 rounded-full"><img  height={15} width={15} src={"/footer/facebook.png"} alt="" /></p>
              <p className="bg-[#FAF8E1] border p-5 rounded-full"><img  height={25} width={25} src={"/footer/twitter.png"} alt="" /></p>
            </span>
        </div>
      </div>
        <div className='w-[100%] '>
          <div className="bg-[url('/footer/footer.png')] bg-cover bg-center grid grid-cols-2 items-end px-32 py-10 h-[350px]">
          <div>
            <p>&copy; Yak Donut. All rights reserved</p>
          </div>
          <div className='text-end'>
            <span className="flex items-start justify-end gap-1">
            <p>Designed and Developed by</p>
            <p><img className='h-5 w-12' height={10} width={10} src={"/footer/webx.png"} alt="" /></p>
            </span>
          </div>

          </div>
        </div>
    </div>
  )
}

export default Footer