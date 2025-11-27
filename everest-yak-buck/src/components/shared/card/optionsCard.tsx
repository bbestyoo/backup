const OptionsCard = (props: any) => {
  return (
    <>
      <h3 className="text-2xl sm:text-4xl text-[#A76E50]">{props.optionsCardHeading}</h3>
      <p className="w-[80vw] sm:w-4/7 text-sm mx-auto sm:mx-0 sm:text-lg mt-3 sm:mt-10 mb-6">{props.optionsCardParagraph}</p>
    </>
  );
};

export default OptionsCard;
