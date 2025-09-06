import Appointment from "@/components/screens/home/appointment";
import AppointmentBuilding from "@/components/screens/home/appointment-building";
import FeaturedSection from "@/components/screens/home/featured";
import HeroSection from "@/components/screens/home/hero";
import OurNeighborhoods from "@/components/screens/home/our-neighborhoods";
import VisionOfBelleau from "@/components/screens/home/vision";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <VisionOfBelleau />
      <Appointment />
      <FeaturedSection />
      <AppointmentBuilding />
      <OurNeighborhoods/>
    </>
  );
};

export default HomePage;
