import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router";

export default function Faq() {
  return (
    <section id="faq" className="bg-[#F6F8FB]">
      <div className="container mx-auto max-w-7xl py-20.5 max-2xl:px-4 sm:py-20">
        <div className="mx-auto flex max-w-[810px] flex-col items-center">
          <h1 className="text-center text-4xl leading-10 font-normal max-sm:max-w-xs sm:text-5xl">
            Frequently Asked
            <span className="text-primary"> Questions</span>
          </h1>

          <p className="mt-7.5 text-center text-xl leading-7.5 text-[#65758B] sm:mt-7">
            Got questions? We've got answers. Find everything you need to know
            about our platform and services.
          </p>
        </div>

        <div className="mx-auto mt-[68px] max-w-4xl rounded-xl bg-white px-6 pt-7 pb-[25px] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
          <h2 className="text-center text-2xl leading-8 font-normal tracking-[-0.6px] text-[#202937]">
            Everything you need to know
          </h2>

          <Accordion
            type="single"
            collapsible
            className="mt-[49px] border-b border-[#E2E8F0]"
          >
            {FrequentlyAskedQuestions.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={faq.question}>
                <AccordionTrigger className="rounded-none text-[17.859px] leading-7 font-normal text-[#202937]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <p className="mt-12 text-center text-base leading-6 font-normal text-[#65758b]">
          Still have questions? We're here to help.
        </p>

        <Link
          to="/contact"
          className="mt-5 block text-center text-base leading-6 font-normal text-[#FF7F0F] hover:underline"
        >
          Contact our support team →
        </Link>
      </div>
    </section>
  );
}

const FrequentlyAskedQuestions = [
  {
    question: "What is Algo All and how does it work?",
    answer:
      "Algo All is an advanced trading platform that leverages algorithms to execute trades on behalf of users. It analyzes market data and makes decisions based on predefined strategies to optimize trading performance.",
  },
  {
    question: "Do I need programming experience to use Algo All?",
    answer:
      "No programming experience is required to use Algo All. Our platform is designed to be user-friendly and accessible to traders of all skill levels. We provide comprehensive tutorials and support to help you get started.",
  },
  {
    question: "How does the AI chatbot help with trading?",
    answer:
      "The AI chatbot assists users by providing real-time market insights, answering trading-related questions, and offering personalized recommendations based on individual trading preferences and strategies.",
  },
  {
    question: "Can I test my strategies before using real money?",
    answer:
      "Yes, Algo All provides a demo account feature that allows users to test their trading strategies in a risk-free environment using virtual funds.",
  },
  {
    question: "What markets and assets can I trade?",
    answer:
      "Algo All supports a wide range of markets and assets, including stocks, forex, cryptocurrencies, and commodities. Users can diversify their trading portfolios by accessing multiple asset classes through our platform.",
  },
  {
    question: "Can I share strategies with other users?",
    answer:
      "Yes, Algo All allows users to share their trading strategies with others on the platform. This feature promotes collaboration and knowledge sharing among traders.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "Yes, Algo All allows users to share their trading strategies with others on the platform. This feature promotes collaboration and knowledge sharing among traders.",
  },
  {
    question: "How do I upgrade or downgrade my plan?",
    answer:
      "Yes, Algo All allows users to share their trading strategies with others on the platform. This feature promotes collaboration and knowledge sharing among traders.",
  },
  {
    question: "Is there a money-back guarantee?",
    answer:
      "Yes, Algo All offers a money-back guarantee within the first 30 days of your subscription. If you're not satisfied with the platform, you can request a full refund.",
  },
];
