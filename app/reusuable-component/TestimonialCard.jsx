import Image from "next/image";

const TestimonialCard = ({ avatar, quote, text, name, role }) => {
  return (
    <div
      className="
        w-full max-w-[375px] flex flex-col gap-4
        p-6 sm:p-8 md:p-10
        rounded-[16px] border border-[#9381FF1A]
        bg-gradient-to-b from-[rgba(255,255,255,0.4)] to-[#FCFCFC]
        backdrop-blur-[19.2px]
        shadow-[0px_9px_16px_0px_rgba(43,27,41,0.04)]
        text-[#2B1B29]
        flex-shrink-0
      "
    >
      {/* Avatar + Quote */}
      <div className="flex flex-col items-start gap-4 sm:gap-6">
        <Image
          src={avatar}
          width={51}
          height={51}
          alt={name}
          className="w-[40px] sm:w-[51px] h-[40px] sm:h-[51px] rounded-full"
        />
        <h4 className="font-serif italic text-[20px] sm:text-[24px] md:text-[28px] leading-[120%] tracking-[-0.03em]">
          “{quote}”
        </h4>
      </div>

      {/* Testimonial Text */}
      <p className="text-sm sm:text-base font-manrope leading-[1.4] text-[#2B1B29B3]">
        {text}
      </p>

      {/* Footer */}
      <div className="mt-auto">
        <p className="font-semibold text-[14px] sm:text-[16px] text-[#2B1B29]">
          {name}
        </p>
        <p className="text-[12px] sm:text-[13px] leading-[1.4] text-[#938A92]">
          {role}
        </p>
      </div>
    </div>
  );
};

export default TestimonialCard;
