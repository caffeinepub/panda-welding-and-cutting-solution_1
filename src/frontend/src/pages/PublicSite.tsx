import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import GallerySection from "../components/GallerySection";
import HeroSection from "../components/HeroSection";
import MapSection from "../components/MapSection";
import Navbar from "../components/Navbar";
import ServicesSection from "../components/ServicesSection";
import WhatsAppButton from "../components/WhatsAppButton";
import { useGetAllContent } from "../hooks/useQueries";

export default function PublicSite() {
  const { data: contentMap } = useGetAllContent();

  const get = (key: string, fallback: string) =>
    contentMap?.get(key) ?? fallback;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        <HeroSection
          heroTitle={get("heroTitle", "PANDA WELDING")}
          heroSubtitle={get("heroSubtitle", "& CUTTING SOLUTION")}
          heroTagline={get(
            "heroTagline",
            "Precision Welding · Expert Fabrication · Industrial Cutting",
          )}
        />

        <AboutSection
          aboutTitle={get("aboutTitle", "ABOUT US")}
          aboutText={get(
            "aboutText",
            "Panda Welding and Cutting Solution is a leading industrial welding and fabrication company based in Jodhpur, Rajasthan. With years of expertise in arc welding, MIG, TIG, and steel fabrication, we deliver precision-engineered solutions for residential, commercial, and industrial clients. Our skilled craftsmen use cutting-edge equipment to ensure the highest quality work on every project.",
          )}
        />

        <ServicesSection />

        <GallerySection />

        <ContactSection
          address={get(
            "contactAddress",
            "Near Ranimangal Hospital, Main Sangariya Bypass, Shanti Nagar, Salawas Road, Jodhpur",
          )}
          phone1={get("contactPhone1", "8660385606")}
          phone2={get("contactPhone2", "6202330105")}
          email={get("contactEmail", "shreekhetlajisales5606@gmail.com")}
          gstin={get("contactGstin", "08MZUPK3525K1ZH")}
          pan={get("contactPan", "MZUPK3525K")}
          udyam={get("contactUdyam", "UDYAM-RJ-22-0083942")}
        />

        <MapSection mapEmbedUrl={get("mapEmbedUrl", "")} />
      </main>

      <Footer
        phone1={get("contactPhone1", "8660385606")}
        phone2={get("contactPhone2", "6202330105")}
        email={get("contactEmail", "shreekhetlajisales5606@gmail.com")}
        address={get(
          "contactAddress",
          "Near Ranimangal Hospital, Main Sangariya Bypass, Shanti Nagar, Salawas Road, Jodhpur",
        )}
        gstin={get("contactGstin", "08MZUPK3525K1ZH")}
        pan={get("contactPan", "MZUPK3525K")}
        udyam={get("contactUdyam", "UDYAM-RJ-22-0083942")}
        footerText={get(
          "footerText",
          `© ${new Date().getFullYear()} Panda Welding and Cutting Solution. All rights reserved.`,
        )}
      />

      <WhatsAppButton whatsappNumber={get("whatsappNumber", "8660385606")} />
    </div>
  );
}
