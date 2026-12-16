import QuoteForm from "./get-qoute-form";
import Steps from "./steps";

function Get_Qoute() {
  return (
    <section
      className='md:py-14 py-10 relative bg-center bg-no-repeat bg-cover before:content-[""] before:absolute before:w-full before:bg-[#191919]  before:h-full before:top-0'
      style={{ backgroundImage: `url("/images/qoute-bg.webp")` }}
    >
      <div className="hale_container relative z-10 flex md:flex-row flex-col-reverse gap-7">
        <div className="md:w-1/2 w-full md:block hidden">
          <Steps />
        </div>
        <div className="md:w-1/2 w-full">
          <p className="text-xl font-semibold text-white mb-4 flex md:flex-row flex-col items-center gap-3 sm:justify-start justify-center">
            <span className="md:text-left text-center">From Idea to Doorstep — Here&apos;s How Simple We Make It</span>
            <span className="block border-b-2 border-white max-w-[61px] w-full"></span>
          </p>
          <h2 className="md:text-4xl text-2xl font-bold text-white mb-8 sm:text-left text-center">
          How We Deliver Premium Custom Printed Boxes Nationwide
           </h2>

          <p className="text-sm font-light text-white md:text-left text-center">Hale Path makes it simple to get premium custom printed boxes delivered anywhere in the United States. Share your box style, size, and artwork, and our team prepares a design proof before production starts. We print with sharp, consistent colour and finish every order with options like matte lamination, gloss coating, and foil accents.</p>
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}

export default Get_Qoute;
