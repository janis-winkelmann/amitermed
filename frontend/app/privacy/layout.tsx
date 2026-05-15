import type { Metadata } from "next";
import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";

export const metadata: Metadata = {
    title: "Am I Termed | Privacy Policy", // Modify the title here
};

const privacyLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <div className="w-full flex justify-center relative">
        {/* header big shadow */}
        <div className="absolute rounded-full top-[-1500px] h-[2000px] w-full max-w-[1500px] top-gradient-shadow opacity-50 sm:opacity-100 z-20"></div>
      </div>
      <Header />
        <div className="mt-10 flex flex-col items-center text-[40px] leading-[50px] sm:text-[60px] sm:leading-[70px] md:text-[100px] md:leading-[110px] relative text-center z-10">
          Privacy Policy
        </div>
        <div className="mt-10 lg:mx-52 md:mx-28 sm:mx-16 mx-10 flex flex-col items-start leading-[30px] sm:text-[25px] sm:leading-[40px] md:text-[20px] md:leading-[50px] relative text-center z-10">
          <p className="text-left">Your privacy is important to us. It is Am I Termed&apos;s policy to respect your privacy regarding any information we may collect from you across our website, <a href="https://amitermed.com">https://amitermed.com</a>, and other sites we own and operate.</p>
          <p className="text-left">We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know <a href="https://amitermed.com">why we’re collecting it</a> and how it will be used.</p>
          <p className="text-left">We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we’ll protect within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.</p>
          <p className="text-left">We dont share any personally identifying information publicly or with third-parties, except when required to by law.</p>
          <p className="text-left">Our website may link to external sites that are not operated by us. Please be aware that we have no control over the content and practices of these sites, and cannot accept <a href="https://amitermed.com">responsibility or liability</a> for their respective privacy policies.</p>
          <p className="text-left">You are free to refuse our request for your personal information, with the understanding that we may be unable to provide you with some of your desired services.</p>
          <p className="text-left">Your continued use of our website will be regarded as acceptance of our practices around privacy and personal information. If you have any questions about how we handle user data and personal information, feel free to <a href="https://amitermed.com">contact us</a>.</p>
          <p className="text-left">We adhere to legal standards and regulations regarding the collection and protection of your personal information.</p>
          <p className="text-left">We do not share your personal information with third parties, except when required to do so by law.</p><br></br>
          <p className="text-left">Information We Collect: We collect the following information through OAuth for the purpose of providing our services:
            <ul className="ml-10">
              <li>UUID</li>
              <li>Email</li>
              <li>Last Sign In</li>
              <li>Created</li>
              <li>Display Name</li>
              <li>Active Usernames (stored in JSON format, which includes usernames with their respective active URL ID for each platform)</li>
            </ul>
          </p><br></br>
          <p className="text-left">We do not keep any logs of IP addresses, user agents, or similar information.</p>
          <p className="text-left">This policy is effective as of 29 January 2024.</p>
        </div>
        <Footer />
    </div>
  );
  };
  
  export default privacyLayout;
  