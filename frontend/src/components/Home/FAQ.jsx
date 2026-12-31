import { useState } from "react";

const faqs = [
    {
        question: "How can I rent a car with Abrid?",
        answer: "Simply browse our available vehicles, choose the car that suits your needs, select your rental dates, and complete your booking request."
    },
    {
        question: "What documents do I need to rent a car?",
        answer: "You will need a valid driving license and a valid identification document. Additional requirements may apply depending on the vehicle and rental conditions."
    },
    {
        question: "Can I cancel or modify my reservation?",
        answer: "Yes, you can request changes or cancellation to your reservation. The applicable conditions depend on your booking details."
    },
    {
        question: "Are there any additional fees?",
        answer: "The rental price is displayed before you confirm your booking. Any applicable additional charges should be clearly communicated during the booking process."
    },
    {
        question: "Can I choose where to pick up the car?",
        answer: "Pickup options depend on the vehicle and its availability. You can check the available pickup details when making your reservation."
    },
    {
        question: "How can I contact customer support?",
        answer: "You can reach our support team through the contact section on Abrid. We will be happy to assist you with your questions."
    }
];

function FAQ() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="px-6 pb-15">
            <hr className="border-border pt-15" />
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div>
                    <span className="text-sm text-accent font-medium">
                        FAQ
                    </span>

                    <h2 className="text-4xl font-semibold tracking-tight mt-4">
                        Got questions?
                        <br />
                        We've got answers.
                    </h2>

                    <p className="text-muted mt-5 max-w-sm leading-relaxed">
                        Everything you need to know about renting with Abrid.
                        Can't find what you're looking for? Get in touch with us.
                    </p>
                </div>

                <div className="divide-y divide-border">
                    {faqs.map((faq, index) => (
                        <div key={index} className="py-5">
                            <button
                                onClick={() =>
                                    setActiveIndex(
                                        activeIndex === index ? null : index
                                    )
                                }
                                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                            >
                                <span className="font-medium text-base">
                                    {faq.question}
                                </span>

                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-chevron-down preview-icon size-5 shrink-0 transition-transform duration-300 ${activeIndex === index? "-rotate-180": ""}`}><path d="m6 9 6 6 6-6"/></svg>
                            </button>

                            <div
                                className={`grid transition-all duration-300 ease-in-out ${
                                    activeIndex === index
                                        ? "grid-rows-[1fr] opacity-100 mt-4"
                                        : "grid-rows-[0fr] opacity-0"
                                }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="text-sm text-muted leading-7">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default FAQ;