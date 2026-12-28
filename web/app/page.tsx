import { FamilyScene } from "@/components/art";
import { AppPromo, CareNeeds, Hero, HowItWorks, PersonalCta, Screening, TopCategories, UspStrip, WhyFamilies } from "@/components/sections";
import { Partners, ReviewsCarousel, ServiceTabs } from "@/components/interactive";
import { GetCareButton, StoreBadges } from "@/components/ui";
import { site } from "@/lib/site";

export default function Home() {
  return <>
    <Hero flush title="Care that comes home" text={`${site.name} brings trusted elderly care, nursing and therapy to families across ${site.city}.`} art={<FamilyScene className="h-auto w-full max-w-[660px]" />}>
      <GetCareButton className="btn max-sm:w-full" /><p className="mt-5 mb-3 text-white">Mobile app:</p><div className="flex justify-center lg:justify-start"><StoreBadges /></div>
    </Hero>
    <UspStrip /><div className="wrap pt-1 pb-[50px]"><Partners /></div>
    <ServiceTabs /><HowItWorks /><WhyFamilies /><CareNeeds /><Screening /><AppPromo /><ReviewsCarousel /><PersonalCta /><TopCategories />
  </>;
}
