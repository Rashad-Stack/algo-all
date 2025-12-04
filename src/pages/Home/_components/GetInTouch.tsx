import Icon from "@/components/Icon";
import ContactForm from "./ContactForm";

export default function GetInTouch() {
  return (
    <section id="contact" className="bg-white pt-20 pb-[104px] sm:pb-20">
      <div className="container mx-auto max-w-7xl max-2xl:px-4">
        <div className="mx-auto flex max-w-[810px] flex-col items-center">
          <h1 className="text-center text-4xl leading-10 font-normal text-[#202937] max-sm:max-w-xs sm:text-5xl">
            Get in
            <span className="text-primary"> Touch</span>
          </h1>

          <p className="mt-7.5 text-center text-xl leading-7.5 text-[#65758B] sm:mt-7">
            Have questions about our platform? Need help with your trading
            strategies? Our team is here to help you succeed.
          </p>
        </div>

        <div className="mt-[68px] flex flex-col sm:flex-row sm:gap-[72px]">
          <div className="flex-1 space-y-8">
            <div className="rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3">
                <Icon src="/icons/email-primary.svg" className="size-6" />
                <h4 className="text-normal text-2xl leading-8 tracking-[-0.6px] text-[#202937]">
                  Email Us
                </h4>
              </div>
              <p className="mt-[13px] text-sm leading-5 font-normal text-[#65758B]">
                Send us an email and we'll respond within 24 hours
              </p>
              <a
                href="mailto:support@example.com"
                className="mt-[31px] inline-block text-[15.875px] leading-6 font-normal text-[#FF7F0F] hover:underline"
              >
                support@algoall.com
              </a>
            </div>

            <div className="rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3">
                <Icon src="/icons/phone-primary.svg" className="size-6" />
                <h4 className="text-normal text-2xl leading-8 tracking-[-0.6px] text-[#202937]">
                  Call Us
                </h4>
              </div>
              <p className="mt-[13px] text-sm leading-5 font-normal text-[#65758B]">
                Speak with our support team during business hours
              </p>
              <a
                href="tel:+15551234567"
                className="mt-[31px] inline-block text-[15.875px] leading-6 font-normal text-[#FF7F0F] hover:underline"
              >
                +1 (555) 123-4567
              </a>

              <p className="mt-3 text-sm leading-5 font-normal text-[#65758b]">
                Mon-Fri: 9AM-6PM EST
              </p>
            </div>

            <div className="rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3">
                <Icon src="/icons/map-primary.svg" className="size-6" />
                <h4 className="text-normal text-2xl leading-8 tracking-[-0.6px] text-[#202937]">
                  Visit Us
                </h4>
              </div>
              <p className="mt-[13px] text-sm leading-5 font-normal text-[#65758B]">
                Our headquarters in the financial district
              </p>
              <address className="mt-7 max-w-[180px] p-0 text-base leading-7 font-normal text-[#202937] not-italic">
                123 Trading Street Financial District New York, NY 10004
              </address>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
