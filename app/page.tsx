import Cover from "@/components/Cover";
import Mission from "@/components/Mission";
import LogoSheet from "@/components/LogoSheet";
import Colors from "@/components/Colors";
import Typography from "@/components/Typography";
import Graphics from "@/components/Graphics";
import Imagery from "@/components/Imagery";
import DosDonts from "@/components/DosDonts";
import Applications from "@/components/Applications";
import Mockups from "@/components/Mockups";
import SlideNav from "@/components/SlideNav";

export default function Home() {
  return (
    <>
      <SlideNav />
      <main>
        <Cover />
        <Mission />
        <LogoSheet />
        <Colors />
        <Typography />
        <Graphics />
        <Imagery />
        <DosDonts />
        <Applications />
        <Mockups />
      </main>
    </>
  );
}
