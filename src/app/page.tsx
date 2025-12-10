import ImageSlider from "../components/ImageSlider";
import Wellness from "../components/Wellness";
import Demo from "../components/Demo";
import WellnessZones from "../components/WellnessZones";
import ROI from "../components/ROI";
import BrainActivation from "../components/BrainActivation";

export default function Home() {
  return (
    <div>
      <ImageSlider />
      <Wellness />
      <Demo/>
      <WellnessZones/>
      <ROI/>
      <BrainActivation/>
    </div>
  );
}
