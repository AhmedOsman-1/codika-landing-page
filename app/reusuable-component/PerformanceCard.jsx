import Image from "next/image";

const PerformanceCard = ({
  imageSrc,
  heading,
  description,
  linkText = "En savoir plus",
  linkIcon = "/assets/more-icon.png",
  reverse = false,
}) => {
  return (
    <div
      className={`relative mx-auto items-center mt-10 flex gap-[40px] ${
        reverse ? "flex-row-reverse" : ""
      }`}
    >
      {/* Image */}
      <Image
        src={imageSrc}
        width={1000}
        height={1000}
        alt="solution"
        className="rounded-xl max-w-[432px] max-h-[600px]"
      />

      {/* Text content */}
      <div className="max-w-[432px] h-[246px] flex flex-col gap-[32px] justify-center">
        <h3 className="font-serif font-medium text-[28px] text-[#2B1B29] leading-snug  text-left">
          {heading}
        </h3>

        <p className="text-[18px] text-[#2B1B29] font-manrope text-left">
          {description}
        </p>

        <div className="flex items-center gap-[12px] text-[18px] text-[#FF8764] font-medium cursor-pointer">
          {linkText}
          <span className="transition-transform hover:translate-x-0.5">
            <Image src={linkIcon} width={20} height={20} alt="moreIcon" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCard;
