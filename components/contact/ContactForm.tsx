export default function ContactForm() {
  return (
    <div className="bg-[#0f2e4f] text-white p-8 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-semibold mb-6 text-center">
        Send Message
      </h2>

      <form className="space-y-4">

        <div>
          <label className="block text-sm mb-1">Full name</label>
          <input
            type="text"
            placeholder="Your full name"
            className="w-full bg-white p-3 rounded-md text-black"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full bg-white p-3 rounded-md text-black"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Message</label>
          <textarea
            rows={5}
            placeholder="Tell us a bit about what you'd like"
            className="w-full bg-white p-3 rounded-md text-black"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-full font-semibold transition"
        >
          Send Message
        </button>

      </form>
    </div>
  );
}