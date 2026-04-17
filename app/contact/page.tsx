import ContactInfo from "@/components/contact/ContactInfo";
import ContactImages from "@/components/contact/ContactImages";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main className="bg-gray-100 min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

        {/* LEFT */}
        <div>
          <ContactInfo />
          <ContactImages />
        </div>

        {/* RIGHT */}
        <ContactForm />

      </div>
    </main>
  );
}