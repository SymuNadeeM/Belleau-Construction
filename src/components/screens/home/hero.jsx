import { SearchIcon2 } from "@/components/shared/svgs";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="w-full h-[calc(100vh-64px)] md:h-[calc(100vh-228px)] lg:h-[calc(100vh+100px)] bg-foreground text-background relative">
      <video
        className="w-full h-full object-cover"
        id="bg-row-video-2_f74d19-7e"
        playsInline
        muted
        loop
        src="https://standish.belleau.ca/wp-content/uploads/2024/10/Web-Hero-Hires2.mp4"
        autoPlay
      ></video>
      {/* content area */}
      <div className="w-full h-full absolute top-0 left-0 text-background p-[80px_24px_96px] md:p-[96px_36px_128px] xl:p-[160px_48.4445px_128px] 2xl:p-[160px_50.3889px_128px] 3xl:p-[160px_64px_128px]">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 items-stretch gap-8">
          <div className=" space-y-4 md:space-y-8 font-medium xl:col-span-2 xxs:pt-8 xs:pt-44  sm:pt-32 lg:pt-12 xl:pt-0 xxl:pt-16 2xl:pt-40 lg:absolute bottom-32">
            <h1 className="text-[clamp(36px,8.5vw,140px)] leading-none">
              Toujours <br />
              au coeur de <br />
              vos projets
            </h1>
            <p className="text-[clamp(16px,1.5vw,22px)] font-jost uppercase">
              Bâtisseur de patrimoine
            </p>
          </div>
          <div className=" flex flex-col justify-between md:items-end gap-4 ">
            <h2 className="text-[clamp(22px,2.5vw,32px)] leading-none md:text-right lg:absolute top-32 right-12">
              Constructeur de maisons <br /> neuves en Estrie depuis 2003
            </h2>
            <Link
              href="/maisons-a-vendre"
              className="inline-block lg:absolute bottom-32 right-12"
            >
              <Button className="rounded-full font-semibold ">
                <span>Trouver ma maison</span>
                <SearchIcon2 />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
