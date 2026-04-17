import Image from "next/image";

export default function ContactImages() {
  return (
    <div className="flex gap-4">
      <Image
        src="/map.png"
        alt="Map"
        width={250}
        height={200}
        className="rounded-xl border-2 border-blue-900 object-cover"
      />

      <Image
        src="/shop.jpg"
        alt="Shop"
        width={250}
        height={200}
        className="rounded-xl border-2 border-blue-900 object-cover"
      />
    </div>
  );
}