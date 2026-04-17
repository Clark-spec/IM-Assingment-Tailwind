import OwnerProfile from "@/components/about/OwnerProfile";
import OwnerInfo from "@/components/about/OwnerInfo";
import Description from "@/components/about/Description";

export default function AboutPage() {
    return (
        <main className="bg-[#0f2e4f] text-white">
            <section className="max-w-5xl mx-auto px-8 py-16 text-center">

                <h1 className="text-4xl md:text-5xl font-bold mb-10">
                    Project Charter
                </h1>

                <OwnerProfile />
                <OwnerInfo />
                <Description />

            </section>
        </main>
    );
}