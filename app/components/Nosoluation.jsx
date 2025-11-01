import SectionHeader from "../reusuable-component/Header";
import PerformanceCard from "../reusuable-component/PerformanceCard";

const Nosolution = () => {
    return (
        <section className="px-[105px] pt-[96px] w-full min-h-screen">
            {/* Reusable Header */}
            <SectionHeader
                tag="Nos solutions"
                title="Des idées"
                highlight="créatives"
                afterText="<br/> faciles à comprendre"
                align="center"
            />

            {/* Reusable Performance Cards */}
            <PerformanceCard
                imageSrc="/assets/soluation-colum.png"
                heading="Identifier les principaux moteurs de la performance créative"
                description="Regroupez les annonces avec des attributs communs pour trouver des informations exploitables sur ce qui fonctionne. Aucun rapport manuel n'est requis."
            />

            <PerformanceCard
                imageSrc="/assets/soluation-colum-2.png"
                heading="Traduire les informations en rapports visuels"
                description="Des rapports créatifs et digestes que toute l'équipe peut comprendre. Éliminez la surcharge d'informations."
                reverse
            />

            <PerformanceCard
                imageSrc="/assets/soluation-colum-3.png"
                heading="Orientez votre équipe dans la bonne direction créative"
                description="Capturez et partagez les apprentissages pour faciliter le processus de production créative de votre équipe. Plus de doutes."
            />
        </section>
    );
};

export default Nosolution;
