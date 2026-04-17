import Image from "next/image";

export default function OwnerProfile() {
    return (
        <div className="flex justify-center mb-8">
            <div className="bg-white p-3 rounded-2xl shadow-lg">
                <Image
                    src="/owner.jpg"
                    alt="Owner"
                    width={260}
                    height={260}
                    className="rounded-xl object-cover"
                />
            </div>
        </div>
    );
}