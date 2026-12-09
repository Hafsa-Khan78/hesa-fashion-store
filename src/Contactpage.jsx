
function ContactPage() {
  return (
    <section className="bg-[#f8f5ef] min-h-screen px-[7%] py-16">

      <div className="text-center mb-14">
        <p className="text-xs tracking-[4px] text-[#a48662] mb-3">
          GET IN TOUCH
        </p>

        <h1 className="text-4xl font-serif text-[#29251f]">
          Contact <span className="italic text-[#a48662]">Us</span>
        </h1>

        <p className="text-gray-500 mt-4">
          We'd love to hear from you. Let's connect!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">

        {/* Contact Information */}
        <div className="bg-[#29251f] text-white p-10">
          <h2 className="text-2xl font-serif mb-6">
            Let's Talk
          </h2>

          <p className="text-gray-300 leading-7 mb-10">
            Have questions about our collections? Feel free to
            contact us. We're always happy to help.
          </p>

          <div className="space-y-7">
            <div>
              <p className="text-[#c5a77d] text-sm mb-2">EMAIL</p>
              <p>hello@hesa.com</p>
            </div>

            <div>
              <p className="text-[#c5a77d] text-sm mb-2">PHONE</p>
              <p>+92 300 1234567</p>
            </div>

            <div>
              <p className="text-[#c5a77d] text-sm mb-2">LOCATION</p>
              <p>Pakistan</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-serif text-[#29251f] mb-7">
            Send Us a Message
          </h2>

          <label className="text-sm text-gray-600">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border border-gray-300 p-3 mt-2 mb-5 outline-none focus:border-[#a48662]"
          />

          <label className="text-sm text-gray-600">Your Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border border-gray-300 p-3 mt-2 mb-5 outline-none focus:border-[#a48662]"
          />

          <label className="text-sm text-gray-600">Message</label>
          <textarea
            rows="5"
            placeholder="Write your message..."
            className="w-full border border-gray-300 p-3 mt-2 mb-6 outline-none focus:border-[#a48662]"
          ></textarea>

          <button
            type="button"
            className="w-full bg-[#29251f] text-white py-3 hover:bg-[#a48662] transition"
          >
            SEND MESSAGE
          </button>
        </form>

      </div>
    </section>
  );
}

export default ContactPage;
