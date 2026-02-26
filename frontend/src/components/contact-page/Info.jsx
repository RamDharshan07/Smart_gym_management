import SocialLinks from "../footer/SocialLinks";

const headingStyles = `relative mb-4 mt-6 pb-2 text-xl font-bold capitalize before:absolute before:bottom-0 before:h-1 before:w-16 before:bg-red`;

function Info() {
  return (
    <div>
      <h3 className="mb-4 text-3xl font-bold">
        We are here for help you To Shape Your Body
      </h3>
      <p className="font-medium text-gray-300">
      Pain itself, sit with love, is of the elite in suffering. The wise endure troubles, except for pain itself, in debt work, a thing, not shadowed by them, but those. Less together with him, to make fairness, to acquire justly!
      </p>
      <div className="grid 2xl:grid-cols-2 2xl:gap-y-8">
        <div>
          <h4 className={headingStyles}>Tamil Nadu , India</h4>
          <address className="font-medium not-italic text-gray-300">
            Sri Eshwar College of Engineering, Kinathukadavu
            <br /> Coimbatore
          </address>
        </div>
        <div>
          <h4 className={headingStyles}>Opening Hours</h4>
          <p className="whitespace-nowrap font-medium text-gray-300">
            Mon to Fri: 9:00 am — 10:00 pm
          </p>
          <p className="whitespace-nowrap font-medium text-gray-300">
            Sat: 10:30 pm — 12:00 am
          </p>
        </div>
        <div>
          <h4 className={headingStyles}>Information</h4>
          <a
            href="tel:+91 8807301284"
            className="block font-medium text-gray-300"
          >
            +91 8807301284
          </a>
          <a
            href="mailto:ramdharshan.e@example.com"
            className="block font-medium text-gray-300"
          >
           ramdharshan.e@example.com
          </a>
        </div>
        <div>
          <h4 className={headingStyles}>Follow Us On</h4>
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}

export default Info;
