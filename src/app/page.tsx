import { profile } from "@/content/profile";
import { Banner } from "@/components/profile/banner";
import { ProfileSidebar } from "@/components/profile/profile-sidebar";
import { ProfileTabs } from "@/components/profile/profile-tabs";
import { ProjectGrid } from "@/components/profile/project-grid";
import { Journey, Skills } from "@/components/profile/tab-panels";

export default function HomePage() {
  return (
    <>
      <Banner text={profile.bannerText} />
      <div className="mx-auto grid max-w-[1920px] gap-12 px-5 pb-20 sm:px-10 lg:grid-cols-[375px_minmax(0,1fr)] lg:gap-[75px] xl:px-[75px]">
        <ProfileSidebar />
        <div className="min-w-0 lg:pt-[90px]">
          <ProfileTabs
            tabs={[
              { id: "projets", label: "Projets", content: <ProjectGrid /> },
              { id: "parcours", label: "Parcours & distinctions", content: <Journey /> },
              { id: "competences", label: "Compétences", content: <Skills /> },
            ]}
          />
        </div>
      </div>
    </>
  );
}
