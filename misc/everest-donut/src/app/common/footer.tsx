import React from 'react'
import Image from "next/image"

function Footer() {
  return (
    <div>
        <div className='w-[100%] '>
          <div className="bg-[url('/footer/footer.png')] bg-cover bg-center grid grid-cols-3 items-end px-32 py-10 h-[400px]">
          <div>
            <p>Contact</p>
            <span className="flex items-center gap-5">
              <p><Image height={10} width={10} src={"/footer/phone.png"} alt="" /></p>
              <p>+977 98123987</p>
            </span>
            <span className="flex items-center gap-5 mb-5">
              <p><Image height={10} width={10} src={"/footer/message.png"} alt="" /></p>
              <p>info@yakDonuts.com</p>
            </span>
            <p>&copy; Yak Donut. All rights reserved</p>
          </div>
          <div className='text-center'>
            <p>Namche Bazzar Solukhumbu <br />Nepal</p>
          </div>
          <div className='text-end'>
            <p>Follow us on</p>
            <span className="flex items-center justify-end gap-5">
              <p><Image height={10} width={10} src={"/footer/instagram.png"} alt="" /></p>
              <p><Image height={10} width={10} src={"/footer/facebook.png"} alt="" /></p>
              <p><Image height={10} width={10} src={"/footer/twitter.png"} alt="" /></p>
            </span>
            <span className="flex items-end justify-end gap-5">
            <p>Designed and Developed by</p>
            <p><Image className='h-5 w-20' height={10} width={10} src={"/footer/webx.png"} alt="" /></p>
            </span>
          </div>

          </div>
        </div>
    </div>
  )
}

export default Footer