import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { gsap } from "gsap";
import svgPaths from "../../../app/components/svgpath";
import images from "../../../app/assests/images";
import PawButton from "../../../app/reuseable-components/paw-button";
import InertiaHover from "../../../app/reuseable-components/inertia-hover";
import ScrollableMarquee from "../../../app/reuseable-components/scrollable-marquee";
import AlertMarquee from "../../../app/reuseable-components/alert-marquee";
import { useNavigate } from "react-router";
import { ROUTE } from "../../../router";
import { trackCallClick } from "../../../lib/analytics";
function ServiceBadge() {
  return (
    <div>
      <img src={images.serviceSticker} alt="Service Badge" className="w-34" />
    </div>
  );
}

function CareBadge() {
  return (
    <div>
      <img src={images.careSticker} alt="Care Badge" className="w-34" />
    </div>
  );
}

function StickerArtwork() {
  return (
    <div className="" data-name="Group">
      <img src={images.happySticker} alt="" className="w-58" />
    </div>
  );
}

// function HeroPetIllustration() {
//   return (
//     <div className="  relative w-ful ">
//       {/* <div className="absolute top-50 -left-60">
//         <HeroVisualCluster />
//       </div> */}

//       <div className="relative w-full ">
//         <img alt="Cat and dog illustration" src={images.cuteCatAndDog} />
//       </div>
//     </div>
//   );
// }
function HeroPetIllustration() {
  return (
    <div className="relative ml-[-23rem] mt-[-3rem] lg:block hidden  ">
      <div className="absolute z-[10000] " style={{ top: "50%", left: "4.8%" }}>
        <InertiaHover
          strength={2}
          rotation={2}
          resistance={100}
          infiniteRotate
          rotateSpeed={8}
          rotateDirection="clockwise"
        >
          <StickerArtwork />
        </InertiaHover>
      </div>

      <div className="absolute z-[10000]" style={{ top: "40%", left: "20%" }}>
        <InertiaHover
          strength={2}
          rotation={1}
          resistance={100}
          infiniteRotate
          rotateSpeed={8}
          rotateDirection="clockwise"
        >
          <CareBadge />
        </InertiaHover>
      </div>

      {/* <div className="absolute z-[10000]" style={{ top: "47%", left: "15%" }}>
        <InertiaHover
          strength={2}
          rotation={1}
          resistance={100}
          infiniteRotate
          rotateSpeed={8}
          rotateDirection="counterclockwise"
        >
          <ServiceBadge />
        </InertiaHover>
      </div> */}

      <img
        alt="Cat and dog illustration"
        className=" !max-w-[1091px] scale-105"
        src={images.cuteCatAndDog}
      />
    </div>
  );
}
function HeroHeadlineBlock() {
  const payoffRef = useRef<HTMLImageElement | null>(null);

  useLayoutEffect(() => {
    const payoff = payoffRef.current;
    if (!payoff || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        payoff,
        { autoAlpha: 0, y: 28, scale: 0.92, rotate: -1 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.9,
          ease: "back.out(1.5)",
        }
      );

      gsap.to(payoff, {
        y: -6,
        duration: 2.2,
        delay: 0.9,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, payoff.parentElement ?? undefined);

    return () => context.revert();
  }, []);

  return (
    <div className="flex w-full shrink-0 justify-center pb-[40px] lg:justify-start lg:pl-10">
      <img
        ref={payoffRef}
        src={images.vetCareWithLove}
        alt="Veterinary care with love."
        className="h-auto w-[clamp(280px,70vw,735px)]"
      />
    </div>
  );
}

function WellnessArrowBadge() {
  return (
    <div className="[height:clamp(40px,6vw,70.949px)] [width:clamp(40px,6vw,71.328px)] relative">
      <svg
        className="absolute block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 71.3277 70.9489"
      >
        <g id="Group 47206">
          <path
            d={svgPaths.p1aa1e520}
            fill="var(--fill-0, #DF1C23)"
            id="Vector 141"
            stroke="var(--stroke-0, #D31A21)"
            strokeDasharray="2 2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g id="to">
            <path
              d={svgPaths.p24eaa9f0}
              fill="var(--fill-0, white)"
              id="Vector"
            />
            <path
              d={svgPaths.p24af4e40}
              fill="var(--fill-0, white)"
              id="Vector_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
function HeroSubheadlineBlock() {
  return (
    <div className="relative inline-flex items-start uppercase lg:ml-10 w-full justify-center lg:justify-start">
      <div className="font-founders text-[#012d1d] [font-size:clamp(18px,3.4vw,40px)] tracking-[-0.02em] font-medium leading-[1.077] text-center lg:text-left">
        <p>Lifelong Wellness</p>
        <div className="flex items-center justify-center lg:justify-start">
          <div className="-mt-[0.2em] rotate-[7deg] lg:mr-[-1rem] [width:clamp(40px,6.7vw,80px)] [height:clamp(40px,6.7vw,80px)]">
            <WellnessArrowBadge />
          </div>
          <p>urgent care</p>
        </div>
      </div>
    </div>
  );
}

function HeroContentBlock() {
  const navigate = useNavigate();
  return (
    <div className=" flex flex-col gap-[10px] items-start  lg:px-[48px] px-4 lg:w-[880.961px] w-full">
      <HeroHeadlineBlock />
      <HeroSubheadlineBlock />
      <p className="mx-auto max-w-[680px] px-2 text-center font-manrope text-base leading-relaxed text-[#012d1d] sm:text-lg lg:ml-10 lg:mx-0 lg:px-0 lg:text-left">
        Looking for a veterinarian in Stone Oak, San Antonio? Lili Veterinary Hospital provides care for dogs and cats, including routine wellness visits and help when pets are sick or injured.
      </p>
      <div className="lg:ml-10 lg:block flex justify-center lg:w-fit w-full items-center">
        <PawButton
          pawTiltAngle={40}
          className="!w-fit"
          onClick={() => navigate(ROUTE.bookAppointment)}
        />
        <div className="lg:block hidden">
          <img src={images.wearehere} alt="" className="w-[230px]" />
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className=" h-full relative   w-full flex flex-col lg:flex-row">
      <HeroContentBlock />
      <HeroPetIllustration />
      <div className="lg:hidden block relative">
        <img src={images.cuteCatandDogMobile} alt="" className="w-full" />

        <div className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-3/4 flex justify-center flex-col items-center">
          <div className="bg-[#FFFFFF] px-6 py-2 rounded-t-[16px] w-fit flex items-center gap-2 justify-center">
            <img src={images.callHint} alt="" />{" "}
            <span
              className="
           font-manrope
    font-bold
    text-[10px]
    leading-[15px]
    tracking-[2px]
    uppercase text-[#62181899]"
            >
              For emergencies and inquiries
            </span>
          </div>
          <a
            href="tel:(210) 257-8496"
            aria-label="Call Lili Veterinary Hospital"
            onClick={() => trackCallClick("home_mobile_hero")}
            className="
        relative
        overflow-hidden
        inline-flex
        items-center
        justify-center
        bg-[#ED1C24]/70
        backdrop-blur-m
        border border-[#D2161E]
        text-white
        font-semibold
        px-8 py-4
        rounded-full

        shadow-lg

        transition-all
        duration-300

        hover:bg-[#ED1C24]/80
       
gap-4
        min-w-[320px]
      "
          >
            <PhoneIcon /> <span>Call Now</span>
          </a>
        </div>
      </div>
    </div>
  );
}
export const PhoneIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 7.34 7.34l1.1-1.84a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
export function HeroBannerSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#d6ebae] ">
      <HeroSection />

      <div className="pointer-events-none md:-mt-50 mt-0 lg:block hidden">
        <div className="relative mx-auto h-[clamp(220px,30vw,460px)] w-full  px-0">
          <ScrollableMarquee />
        </div>
      </div>
      <div className="lg:hidden block">
        <AlertMarquee bgColor="#214A1E" />
      </div>
    </section>
  );
}

export default HeroBannerSection;
