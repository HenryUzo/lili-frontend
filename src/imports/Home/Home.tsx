import { Link } from "react-router-dom";
import { ROUTE } from "../../router";
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_NUMBER, trackCallClick } from "../../lib/analytics";
import HeroBannerSection from "./banner-section/BannerSection";
import TrustSection from "./trust-section/TrustSection";
import CareFeatureSections from "./care-feature-section/CareFeatureSections";
import PetServicesMatterSection from "./pet-services-matter-section/PetServicesMatterSection";
import WellnessPlanSection from "./wellness-plan-section/WellnessPlanSection";
import FaqSection from "./faq-section/FaqSection";
import SplitRevealSlider from "../../app/reuseable-components/split-reveal-slider";
import images from "../../app/assests/images";
import HoverCursorWrapper from "../../app/reuseable-components/hover-cursor-wrapper";


export default function HomeSections() {
  return (
    <div
      className="bg-[#f1ffeb] content-stretch flex flex-col items-start relative size-full overflow-hidden"
      data-page="home"
    >
      <HeroBannerSection />
      <section aria-labelledby="home-care-links" className="w-full bg-[#F2F7EE] px-6 py-10 md:px-16">
        <div className="mx-auto max-w-[1280px]">
          <h2 id="home-care-links" className="font-founders text-3xl font-medium text-[#006838]">
            Explore care in Stone Oak, San Antonio
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#3F5145]">
            Find care for your dog or cat, request a visit, or call our team.
          </p>
          <nav aria-label="Explore veterinary services" className="mt-5 flex flex-wrap gap-3">
            {[
              { label: "Urgent Care", path: ROUTE.urgentCare },
              { label: "Dental Care", path: ROUTE.dentalCare },
              { label: "Vaccinations", path: ROUTE.vaccination },
              { label: "Microchipping", path: ROUTE.microchipping },
            ].map(({ label, path }) => (
              <Link key={path} to={path} className="rounded-full border border-[#006838]/30 bg-white px-5 py-3 font-semibold text-[#006838] hover:bg-[#E5F2DD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link to={ROUTE.bookAppointment} className="rounded-full bg-[#006838] px-6 py-3 font-semibold text-white hover:bg-[#005028] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Request an Appointment
            </Link>
            <a href={`tel:${CLINIC_PHONE_NUMBER}`} onClick={() => trackCallClick("home_care_links")} className="rounded-full px-3 py-3 font-semibold text-[#006838] underline underline-offset-4">
              Call {CLINIC_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
      <TrustSection />
      <CareFeatureSections />
      <PetServicesMatterSection />
      <WellnessPlanSection />
      <HoverCursorWrapper cursorImage={images.loveRed} className="w-full" >
        <SplitRevealSlider
        leftImage={images.before}
        rightImage={images.after}
        leftLabel="After"
        rightLabel="Before"
      />
      </HoverCursorWrapper>
      
      
      
      <FaqSection />
    </div>
  );
}
