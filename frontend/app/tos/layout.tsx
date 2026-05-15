import type { Metadata } from "next";
import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";

export const metadata: Metadata = {
    title: "Am I Termed | Terms of Service",
};

const tosLayout = async ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <div className="w-full flex justify-center relative">
                {/* header big shadow */}
                <div className="absolute rounded-full top-[-1500px] h-[2000px] w-full max-w-[1500px] top-gradient-shadow opacity-50 sm:opacity-100 z-20"></div>
            </div>
            <Header />
            <div className="mt-10 flex flex-col items-center text-[40px] leading-[50px] sm:text-[60px] sm:leading-[70px] md:text-[100px] md:leading-[110px] relative text-center z-10">
                Terms of Service
            </div>
            <div className="mt-10 lg:mx-52 md:mx-28 sm:mx-16 mx-10 flex flex-col items-start leading-[30px] sm:text-[25px] sm:leading-[40px] md:text-[20px] md:leading-[50px] relative text-center z-10">
                <p className="text-left">By using our website, <a href="https://amitermed.com">https://amitermed.com</a>, and associated services, you agree to comply with and be bound by the following terms and conditions of use. Please read these Terms of Service carefully before accessing or using our services.</p>

                <p className="text-left"><strong>1. Acceptance of Terms</strong></p>
                <p className="text-left">By accessing or using our services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our services.</p>

                <p className="text-left"><strong>2. Prohibited Activities</strong></p>
                <p className="text-left">You are expressly prohibited from engaging in the following activities:</p>
                <ol className="text-left ml-10">
                    <li>Undermining the integrity or functionality of the service.</li>
                    <li>Intentionally providing false information about the service.</li>
                    <li>Attempting to exploit or reverse engineer the service.</li>
                    <li>Engaging in any malicious attacks on the service.</li>
                </ol>

                <p className="text-left"><strong>3. Right to Ban</strong></p>
                <p className="text-left">We reserve the right to ban users at our discretion and without providing any reason. If we determine, in our sole discretion, that you have violated these Terms of Service or engaged in any prohibited activities, we may ban your access to our services without prior notice.</p>

                <p className="text-left"><strong>4. Modifications to Terms</strong></p>
                <p className="text-left">We reserve the right to update or modify these Terms of Service at any time without prior notice. It is your responsibility to review these terms periodically for changes. Your continued use of the services after any modifications will constitute your acceptance of the updated terms.</p>

                <p className="text-left"><strong>5. Disclaimer</strong></p>
                <p className="text-left">We provide our services on an &quot;as is&quot; and &quot;as available&quot; basis. We make no warranties or representations, express or implied, about the accuracy, reliability, suitability, or availability of the services.</p>

                <p className="text-left"><strong>6. Governing Law</strong></p>
                <p className="text-left">These Terms of Service are governed by and construed in accordance with the laws of [Your Jurisdiction], and you irrevocably submit to the exclusive jurisdiction of the courts in that jurisdiction.</p>

                <p className="text-left"><strong>7. Contact Information</strong></p>
                <p className="text-left">If you have any questions about these Terms of Service, please <a href="https://amitermed.com">contact us</a>.</p>

                <p className="text-left">These Terms of Service are effective as of 29 January 2024..</p>
            </div>
            <Footer />
        </div>
    );
};

export default tosLayout;