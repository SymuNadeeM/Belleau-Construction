"use client";
import BlackWhiteButton from "@/components/ui/black-white-button";
import Flex from "@/components/ui/flex";
import Image from "@/components/ui/image";
import SecondaryButton from "@/components/ui/secondary-button";
import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
// import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Grid from "@/components/ui/Grid";
import { Thumbnails } from "yet-another-react-lightbox/plugins";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Video from "yet-another-react-lightbox/plugins/video";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

const HeaderSection = () => {
  const [open, setOpen] = useState(false);

  const images = [
    { src: "/propriety-image.png", title: "Image 1" },
    { src: "/propriete-map.png", title: "Image 1" },
    { src: "/propriete-map2.png", title: "Image 1" },
  ];
  return (
    <section className="py-8 xl:py-16">
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={images}
        plugins={[Captions, Fullscreen, Slideshow, Thumbnails, Video, Zoom]}
      />
      <div className="container_small box-border">
        <Grid className="grid-cols-10 gap-2.5 lg:gap-7">
          <div className="col-span-7  relative overflow-hidden">
            <Flex className=" gap-2 lg:gap-4 items-center flex-wrap absolute top-3 left-3 lg:top-7 lg:left-7 z-20">
              <SecondaryButton>
                <span>
                  <FaHeart />
                </span>
                <span>Coup de coeur</span>
              </SecondaryButton>
              <SecondaryButton text="Novelty" />
            </Flex>
            <BlackWhiteButton
              className="absolute left-3 lg:left-7  bottom-3 lg:bottom-7 z-20"
              text="PLANS"
            />
            <div className=" max-h-[580px] h-full rounded-2xl xl:rounded-3xl overflow-hidden bg-cover">
              <Image
                onClick={() => setOpen(true)}
                className="w-full object-cover h-full object-center relative after:absolute after:content-[''] after:w-full after:h-full after:bg-black  mb-2 lg:mb-7 after:top-0 after:left-0 after:opacity-10 hover:after:opacity-0 cursor-pointer ease-in-out transition-all duration-500"
                width={880}
                height={580}
                src={images[0].src}
              />
            </div>
          </div>
          <div className="relative col-span-3">
            <div className="w-full">
              <Image
                onClick={() => setOpen(true)}
                className="rounded-2xl bg-cover max-h-[580px] xl:rounded-3xl relative after:absolute after:content-[''] after:w-full after:h-full after:bg-black  mb-2 lg:mb-7 after:top-0 after:left-0 after:opacity-50 hover:after:opacity-60 cursor-pointer ease-in-out transition-all duration-500 "
                src={images[1].src}
                width={300}
                height={200}
              />
            </div>
            <div>
              <Image
                onClick={() => setOpen(true)}
                className="rounded-2xl xl:rounded-3xl relative after:absolute after:content-[''] after:w-full after:h-full after:bg-black after:top-0 after:left-0 after:opacity-50 hover:after:opacity-60 cursor-pointer  ease-in-out transition-all duration-500 "
                src={images[2].src}
              />
            </div>
          </div>
        </Grid>
      </div>
    </section>
  );
};

export default HeaderSection;
