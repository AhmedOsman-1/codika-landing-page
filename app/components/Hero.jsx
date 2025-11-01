import logoMirage from "@/public/assets/mirage.png";
import logoStatic from "@/public/assets/static.png";
import logoTransistor from "@/public/assets/transistor.png";
import logoTuple from "@/public/assets/tuple.png";
import logoWorktion from "@/public/assets/worktion.png";
import Image from "next/image";
import Button from "./Button";

const Hero = () => {
    return (
        <section className="p-[100px]">
            <div className="text-center flex flex-col gap-[40px]">
                <h1 className="text-5xl font-medium">
                    Diffusez plus de
                    <br />
                    publicités{" "}
                    <span className="font-instrument-serif italic inline-block relative">
                        gagnantes
                        <Image
                            src="/assets/Vector 1.png"
                            alt="signature"
                            width={200}
                            height={20}
                            className="absolute -bottom-4 left-0"
                        />
                    </span>
                </h1>

                <p className="text-[#3A2E39] text-[18px]">
                    De superbes rapports créatifs pour aider votre équipe à
                    générer davantagede <br />
                    revenus à partir de vos publicités sociales payantes
                </p>
                <div>
                    <div className="w-[238px] h-[72px] mx-auto flex items-center justify-center gap-[10px] opacity-100 rounded-[40px] p-2 bg-[#D3D3E233] border border-[#E3E3F9] shadow-[0px_1px_1px_0px_#FFFFFF,inset_0px_1px_2px_0px_#3A2E391A] transition-all hover:shadow-[0px_2px_2px_0px_#FFFFFF,inset_0px_1px_3px_0px_#3A2E39] relative">
                        <Button
                            variant="primary"
                            className="relative w-[222px] h-[56px]">
                            Réserver une démo
                        </Button>
                    </div>
                    <p className="text-[#584E57] text-[14px] mt-[10px]">
                        Pas de CB requise — c’est gratuit.
                    </p>
                </div>
                <div className="mx-auto">
                    <Image
                        className="rounded-[16px]"
                        src="/assets/ios.png"
                        alt="app screenshot"
                        width={700}
                        height={400}
                    />
                </div>
                <div>
                    <p className="uppercase text-[13px] font-semibold  text-[#584E57]">
                        Ils nous font confiance
                    </p>

                    {(() => {
                        const logos = [
                            { src: logoTuple, alt: "Tuple" },
                            { src: logoTransistor, alt: "Transistor" },
                            { src: logoStatic, alt: "Static" },
                            { src: logoMirage, alt: "Mirage" },
                            { src: logoWorktion, alt: "Worktion" },
                        ];
                        return (
                            <div className="mt-4 flex items-center justify-center gap-6 flex-wrap opacity-80">
                                {logos.map((logo, index) => (
                                    <Image
                                        key={index}
                                        src={logo.src}
                                        alt={logo.alt}
                                        width={130}
                                        height={40}
                                        className="object-contain"
                                    />
                                ))}
                            </div>
                        );
                    })()}
                </div>
            </div>
        </section>
    );
};

export default Hero;
