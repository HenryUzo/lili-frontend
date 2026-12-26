import { Link } from "react-router-dom";
import { CheckCircle2, MapPin, PawPrint, ScanLine } from "lucide-react";
import { ROUTE } from "../../router";
import Seo from "../components/seo/Seo";
import images from "../assests/images";
import PhoneCallDialog from "../reuseable-components/call-modal";
import { CLINIC_PHONE_DISPLAY } from "../../lib/analytics";

const highlights = [
  { icon: PawPrint, label: "Dogs & cats" },
  { icon: ScanLine, label: "ISO-compliant microchips" },
  { icon: MapPin, label: "San Antonio" },
];

const steps = [
  {
    number: "01",
    title: "Talk with our team",
    description:
      "Ask us about microchipping for your pet, what to expect at the visit, and how it can fit into their care.",
  },
  {
    number: "02",
    title: "Have the microchip placed",
    description:
      "Our team uses an ISO-compliant microchip. We can explain the placement process and answer your questions before getting started.",
  },
  {
    number: "03",
    title: "Keep your contact details current",
    description:
      "After placement, register the chip and update your phone number and address whenever they change so you can be reached if your pet is found.",
  },
];

const questions = [
  {
    question: "What does a microchip do?",
    answer:
      "A microchip carries a unique identification number that can be read with a scanner. A shelter or veterinary team can use that number to look up the contact details associated with the chip registration.",
  },
  {
    question: "Does a microchip track my pet’s location?",
    answer:
      "No. A microchip is an identification device, not a GPS tracker. It does not show your pet’s live location, so a collar and ID tag remain useful too.",
  },
  {
    question: "Why does registration matter?",
    answer:
      "The chip works best as a way to reunite you with your pet when its registration is linked to current contact information. Keep your details updated with the registry after you move or change phone numbers.",
  },
  {
    question: "How can I check my pet’s registration before travel?",
    answer:
      "Check the contact details with the registry that holds your pet’s microchip number. If you do not know the number, ask your veterinary team about scanning your pet for the chip.",
  },
  {
    question: "Can I ask about microchipping during a visit?",
    answer:
      "Yes. Request an appointment or call the clinic, and our team can discuss your pet’s needs and answer questions about the service.",
  },
];

export default function ServiceMicrochipping() {
  return (
    <>
      <Seo
        title="Pet Microchipping in San Antonio | Lili Veterinary Hospital"
        description="Dog and cat microchipping in San Antonio. Learn how ISO-compliant chips and registration help identify lost pets. Request a visit at Lili Veterinary Hospital."
        path={ROUTE.microchipping}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Pet Microchipping",
          serviceType: "Veterinary microchipping",
          areaServed: "San Antonio, Texas",
          provider: {
            "@type": "VeterinaryCare",
            name: "Lili Veterinary Hospital",
            url: "https://www.liliveterinaryhospital.com",
          },
          url: "https://www.liliveterinaryhospital.com/microchipping-san-antonio",
        }}
      />

      <main className="w-full overflow-hidden bg-white">
        <section className="relative bg-[#F2F7EE] px-6 pb-14 pt-12 sm:px-10 md:px-16 md:pb-20 md:pt-16 lg:px-20 lg:pb-24">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div className="relative z-10">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#006838]/15 bg-white/80 px-4 py-2 font-manrope text-sm font-semibold text-[#006838]">
                <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                ISO-compliant microchips
              </p>
              <h1 className="max-w-[720px] font-founders text-[42px] font-medium leading-[1.02] tracking-[-0.035em] text-[#006838] sm:text-[54px] lg:text-[68px]">
                Pet Microchipping in San Antonio
              </h1>
              <p className="mt-6 max-w-[620px] font-founders text-lg leading-[1.5] text-[#3F5145] md:text-xl">
                Lili Veterinary Hospital uses ISO-compliant microchips to help
                identify pets if they become lost. A microchip is a lasting
                identification aid; keeping its registry contact information
                current is an important part of using it.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {highlights.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-sm font-medium text-[#214a1e] shadow-sm"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4 text-[#006838]" />
                    {label}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to={ROUTE.bookAppointment}
                  className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#006838] px-7 py-4 font-paytone text-base text-white shadow-[0_10px_28px_rgba(0,104,56,0.18)] transition hover:bg-[#005028] focus:outline-none focus:ring-4 focus:ring-[#006838]/20"
                >
                  Request an Appointment
                </Link>
                <PhoneCallDialog
                  location="microchipping_page"
                  trigger={
                    <button
                      type="button"
                      className="min-h-14 rounded-full px-5 py-3 text-left font-founders text-base font-medium text-[#006838] underline decoration-2 underline-offset-4"
                    >
                      Call {CLINIC_PHONE_DISPLAY}
                    </button>
                  }
                />
              </div>
              <p className="mt-3 text-sm text-[#58655B]">
                Contact our team to discuss availability and what to expect for your pet.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
              <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-[#D6EBAE] sm:-right-7 sm:-top-7 sm:h-40 sm:w-40" />
              <div className="relative overflow-hidden rounded-[30px] bg-[#E1EADF] shadow-[0_24px_55px_rgba(29,66,39,0.14)] sm:rounded-[42px]">
                <img
                  src={images.petExam}
                  alt="A pet receiving attentive veterinary care"
                  className="aspect-[4/3] w-full object-cover sm:aspect-[1.08/1]"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-white/90 p-4 shadow-lg backdrop-blur sm:inset-x-6 sm:bottom-6 sm:p-5">
                  <p className="font-paytone text-base text-[#214a1e] sm:text-lg">
                    A simple extra layer of identification
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#58655B]">
                    Microchips complement a collar and ID tag; they do not replace them.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-3 hidden rounded-2xl bg-[#D6EBAE] px-5 py-4 font-queen text-2xl text-[#204E1C] shadow-md sm:block lg:-left-7">
                Here to help
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-16 sm:px-10 md:px-16 md:py-20 lg:px-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="font-manrope text-xs font-bold uppercase tracking-[0.16em] text-[#A44E2F]">
                Why microchip identification?
              </p>
              <h2 className="mt-3 font-founders text-3xl font-medium leading-tight text-[#416352] md:text-4xl">
                A permanent ID that can help bring pets home
              </h2>
            </div>
            <div className="space-y-5 font-manrope text-base leading-7 text-[#414844] md:text-lg md:leading-8">
              <p>
                Collars and tags are easy to see, but they can come off. A
                microchip provides another way for a veterinary clinic or
                shelter to identify a pet when they scan for a chip.
              </p>
              <p>
                The chip itself does not contain your home address or track a
                pet’s location. The identification number is useful when it is
                registered and connected to up-to-date contact details.
              </p>
              <p>
                Lilivet uses ISO-compliant microchips. If you have questions
                about your pet’s records, an existing chip, or the next steps,
                contact our team before your visit.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#F5F3EE] px-6 py-16 sm:px-10 md:px-16 md:py-20 lg:px-20">
          <div className="mx-auto max-w-[1180px]">
            <div className="max-w-[680px]">
              <p className="font-manrope text-xs font-bold uppercase tracking-[0.16em] text-[#A44E2F]">
                What to expect
              </p>
              <h2 className="mt-3 font-founders text-3xl font-medium leading-tight text-[#416352] md:text-4xl">
                Microchipping, step by step
              </h2>
              <p className="mt-4 font-manrope text-base leading-7 text-[#58655B] md:text-lg">
                Our team can explain the process and answer questions about
                scheduling, registration, and caring for your pet afterward.
              </p>
            </div>

            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="rounded-[26px] border border-black/[0.04] bg-white p-6 shadow-[0_16px_35px_rgba(0,0,0,0.05)] md:p-8"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#DDE5D7] font-paytone text-sm text-[#006838]">
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-founders text-xl font-medium text-[#416352] md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-manrope text-sm leading-6 text-[#58655B] md:text-base md:leading-7">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-16 sm:px-10 md:px-16 md:py-20 lg:px-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="font-manrope text-xs font-bold uppercase tracking-[0.16em] text-[#A44E2F]">
                Common questions
              </p>
              <h2 className="mt-3 font-founders text-3xl font-medium leading-tight text-[#416352] md:text-4xl">
                Microchipping FAQs
              </h2>
            </div>
            <div className="divide-y divide-[#E4E8E1] border-y border-[#E4E8E1]">
              {questions.map((item) => (
                <article key={item.question} className="py-5 md:py-6">
                  <h3 className="font-founders text-lg font-medium text-[#214a1e] md:text-xl">
                    {item.question}
                  </h3>
                  <p className="mt-2 font-manrope text-sm leading-6 text-[#58655B] md:text-base md:leading-7">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#D6EBAE] px-6 py-14 sm:px-10 md:px-16 md:py-16 lg:px-20">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-6 rounded-[28px] bg-white/80 p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[650px]">
              <h2 className="font-founders text-2xl font-medium text-[#214a1e] md:text-3xl">
                Ask us about microchipping
              </h2>
              <p className="mt-2 font-manrope text-sm leading-6 text-[#58655B] md:text-base">
                Our San Antonio team can help you understand the service and plan a visit for your pet.
              </p>
            </div>
            <Link
              to={ROUTE.bookAppointment}
              className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full bg-[#006838] px-7 py-4 font-paytone text-base text-white transition hover:bg-[#005028] focus:outline-none focus:ring-4 focus:ring-[#006838]/20"
            >
              Request an Appointment
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

