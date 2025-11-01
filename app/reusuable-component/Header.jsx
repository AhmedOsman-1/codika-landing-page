import React from "react";

const SectionHeader = ({ 
  tag, 
  title, 
  highlight, 
  afterText, 
  align = "center" 
}) => {
  const textAlignClass =
    align === "left"
      ? "text-left items-start"
      : align === "right"
      ? "text-right items-end"
      : "text-center items-center";

  // build dynamic HTML string
  const combinedHTML = `
    ${title || ""}
    ${highlight ? `<span class='font-instrument-serif italic inline-block'>${highlight}</span>` : ""}
    ${afterText ? ` ${afterText}` : ""}
  `;

  return (
    <div className={`flex flex-col gap-4 ${textAlignClass}`}>
      {/* Tag pill */}
      {tag && (
        <div className="w-fit px-3 py-2 rounded-[30px] border border-[#FF87641A] bg-[#FF87641A]">
          <span className="text-[14px] leading-none tracking-[-0.03em] text-[#FF8764]">
            {tag}
          </span>
        </div>
      )}

      {/* Title */}
      <div className="text-[#2B1B29]">
        <h1
          className="text-5xl font-medium leading-snug"
          dangerouslySetInnerHTML={{ __html: combinedHTML }}
        />
      </div>
    </div>
  );
};

export default SectionHeader;
