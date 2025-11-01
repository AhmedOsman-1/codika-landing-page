const Button = ({ children, variant = "primary", className = "", onClick }) => {
    const baseStyles =
        "font-semibold rounded-[50px] px-[20px] py-[10px] h-[40px] transition-all";

    const variants = {
        primary: `
            
            p-4
            text-black
            
            bg-gradient-to-r from-[#FF8764] to-[#FF8764]
            shadow-[1px_1px_1px_#FF8764,1px_1px_6px_#3A2E39,inset_0_0_10px_rgba(255,243,154,0.4)]
            hover:shadow-[2px_2px_2px_#FF8764,2px_2px_8px_#3A2E39,inset_0_0_15px_rgba(255,243,154,0.5)]
        `,
        secondary: `
            relative
            max-w-[125px]
            border border-[#FCFCFC]
            bg-[linear-gradient(to_right,_#FFFFFF_20%,_#FCFCFC_80%)]
            backdrop-blur-[16px]
            text-black
            shadow-sm
            hover:shadow-md
        `,
        custom: "",
    };

    const variantStyles = variants[variant] || variants.primary;

    return (
        <button
            className={`${baseStyles} ${variantStyles} ${className}`}
            onClick={onClick}>
            {children}
        </button>
    );
};

export default Button;
