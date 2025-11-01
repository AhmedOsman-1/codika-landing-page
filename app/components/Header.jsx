import Image from "next/image";
import Button from "./Button";

const Header = () => {
    return (
        <header className="w-full h-[96px]">
            <div className="max-w-[1240px] h-full mx-auto px-4 md:px-8 lg:px-4 ">
                <div className="flex justify-between items-center h-full">
                    <div>
                        <Image
                            src="/CreaBoost..png"
                            height={50}
                            width={100}
                            alt="Creaboost"
                        />
                    </div>
                    <nav
                        className="
  text-sm font-medium
  hidden
  text-gray-900 
  w-[380px] h-[40px] 
  md:flex items-center justify-center gap-[32px]
  rounded-[40px] 
  px-[32px] py-[8px]
  border border-[#E3E3F9]
  bg-[#D3D3E233]
  shadow-[0px_1px_1px_0px_#FFFFFF,_inset_0px_1px_2px_0px_rgba(58,46,57,0.1)]
">
                        <ul className="flex gap-[32px]">
                            <li>Nos solutions</li>
                            <li>Avis clients</li>
                            <li>Tarifs</li>
                            <li>FAQ</li>
                        </ul>
                    </nav>

                    <div className="flex gap-[8px] max-w-[296px] max-height-[40px] text-sm ">
                        <Button variant="primary">Réserver une démo</Button>

                        <Button variant="secondary">Se connecter</Button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
