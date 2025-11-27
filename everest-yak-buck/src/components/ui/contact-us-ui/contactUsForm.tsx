import Button from "../../shared/button/button";
import Heading from "../../shared/heading/heading";

const ContactUsForm = () => {
  return (
    <>
      <div className=" bg-[#0B5B32] inset-0 h-full flex justify-center items-center py-5 pb-20">
        <div className="w-9/11 mx-auto mt-32 flex justify-around">
          <div className="flex flex-col ">
            <Heading
              display="flex"
              firstHeading="Get in touch"
              secondHeading="with us"
              flexColType="flex-col"
              firstTextSize="text-4xl"
              secondTextSize="text-6xl"
              textcolor= "true"
            />
            <img
              className="w-[100vw] "
              src="./contact-us/contact-us-coffee-cup.svg"
              alt=""
            />
          </div>
          <div className="flex justify-start  ">
            <div className="w-9/11">
              <h2 className="text-2xl text-green-100">Send us a Message</h2>
              <p className="mt-6 mb-4 text-[#C9C9CA] text-sm">
                We’d love to hear from you! Whether you have a question,
                feedback, or just want to say hello, feel free to reach out.
                Let’s connect over great coffee and good conversations.
              </p>
              <div className="flex flex-col gap-4 text-[#949395]">
                <div className="py-2 px-4 flex gap-2 border border-[#616062] rounded-xl">
                  <img src="./contact-us/user-icon.svg" alt="name" />
                  <input
                    className="w-full outline-none"
                    type="text"
                    name=""
                    id=""
                    placeholder="Name"
                  />
                </div>
                <div className="py-2 px-4 flex gap-2 border border-[#616062] rounded-xl">
                  <img src="./contact-us/mail-icon.svg" alt="name" />
                  <input
                    className="w-full outline-none"
                    type="text"
                    name=""
                    id=""
                    placeholder="Email"
                  />
                </div>
                <div className="py-2 px-4 flex gap-2 border border-[#616062] rounded-xl">
                  <img src="/contact-us/telephone-icon.svg" alt="name" />
                  <input
                    className="w-full outline-none"
                    type="text"
                    name=""
                    id=""
                    placeholder="phone"
                  />
                </div>
                <textarea
                  className="w-full py-2 px-4 h-24 outline-none border border-[#616062] rounded-xl resize-none"
                  name=""
                  id=""
                  placeholder="Message"
                ></textarea>
                <Button
                  bgColor="bg-green-400"
                  buttonText="Send Message"
                  hoverColor="hover:bg-green-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUsForm;
