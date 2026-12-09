
function AboutPage() {
  return (
    <section className="bg-[#f8f5ef] min-h-screen px-[7%] py-20">

      <div className="text-center mb-16">
        <p className="text-xs tracking-[4px] text-[#a48662] mb-4">
          OUR STORY
        </p>

        <h1 className="text-5xl font-serif text-[#29251f]">
          About <span className="italic text-[#a48662]">HESA</span>
        </h1>

        <p className="text-gray-500 mt-5 max-w-xl mx-auto leading-7">
          Celebrating modesty, elegance and timeless fashion
          through thoughtfully designed collections.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        <div className="h-96 overflow-hidden">
          <img
            src="https://thehijabeez.com.pk/cdn/shop/files/IMG_7105.jpg?v=1738859173&width=800"
            alt="HESA modest fashion"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs tracking-[3px] text-[#a48662] mb-4">
            MODESTY IS AN ART
          </p>

          <h2 className="text-3xl font-serif text-[#29251f] leading-snug">
            Elegance Begins With Confidence
          </h2>

          <p className="text-gray-600 leading-8 mt-6">
            At HESA, we believe modest fashion is more than just clothing.
            It is a beautiful expression of confidence, comfort and
            individuality.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            Our collections bring together timeless designs,
            graceful styles and modern elegance for every woman.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-9">
            <div>
              <h3 className="font-serif text-xl text-[#a48662]">
                Our Vision
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Making modest fashion elegant and accessible.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl text-[#a48662]">
                Our Mission
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Celebrating every woman's unique style.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutPage;
