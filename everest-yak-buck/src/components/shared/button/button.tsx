const Button = (props: any) => {
  return (
    <>
      <button
        className={`px-10 py-2 sm:px-16  group sm:py-4 ${props.bgColor} text-sm rounded-4xl ${props.hoverColor} cursor-pointer flex gap-2 justify-center items-center`}
      >
        <h4 className="text-white font-semibold ">{props.buttonText}</h4>
        {props.buttonText === "Visit our site" && (
          <img src="./our-venture/arrow-up-right.svg" alt="" />
        )}
      </button>
    </>
  );
};

export default Button;
