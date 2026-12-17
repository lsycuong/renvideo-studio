import ButtonHero from "@/components/ui/button-hero";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

const HaiperPromo = () => {
  return (
    <div className="relative overflow-hidden bg-black before:absolute before:-top-4 before:start-1/2 before:block before:size-[1000px] before:-translate-x-1/2 before:-translate-y-full before:scale-x-[2] before:rounded-full before:bg-[conic-gradient(from_-90deg_at_50%_50%,#DCFF63_0deg,#7BF4E2_91.8deg,#3A6DF2_185.4deg,#FF5C2E_253.8deg,#FFBE26_302.4deg,#DCFF63_360deg)] before:blur-[100px] after:absolute after:-bottom-6 after:start-1/2 after:block after:size-[1000px] after:-translate-x-1/2 after:translate-y-full after:scale-x-[2] after:rounded-full after:bg-[conic-gradient(from_-90deg_at_50%_50%,#DCFF63_0deg,#7BF4E2_91.8deg,#3A6DF2_185.4deg,#FF5C2E_253.8deg,#FFBE26_302.4deg,#DCFF63_360deg)] after:blur-[100px]">
      <div className="relative z-[1] mx-auto max-w-[1112px] px-4 py-14 text-center md:py-[160px]">
        <img
          alt="Try Premium AI Video for Free on OMni AI"
          loading="lazy"
          width="96"
          height="96"
          decoding="async"
          data-nimg="1"
          className="mx-auto size-12 lg:size-24"
          src="https://cdn.pollo.ai/prod/public/images/text-to-video/pollo-logo-icon.png"
        />
        <h2 className="text-2xl font-bold md:text-7xl">
          Try Premium AI Video for Free on OMni AI
        </h2>
        <p className="text-f-text-secondary mx-auto pt-2 text-sm md:max-w-full md:pt-3 md:text-base">
          Experience the power of multiple state-of-the-art AI models with
          enhanced features and superior performance. Create unique,
          high-quality AI videos effortlessly with OMni AI.
        </p>
        <div
          className="relative flex rounded-full before:rounded-full after:rounded-full p-0.5
             mx-auto mt-6 w-fit md:mt-10 PolloButton_pollo-button__RwLVJ before:hidden"
        >
          <Link href="/app">
            <ButtonHero
              text="Get started for Free"
              be_icon={<ArrowRight size={20} />}
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HaiperPromo;
