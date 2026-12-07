import Sidebar from "@/components/Sidebar";
import ObjectiveSection from "@/components/ObjectiveSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import ReferencesSection from "@/components/ReferencesSection";
import ProfileSection from "@/components/ProfileSection";
import { LeafSprig } from "@/components/Decor";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export default function Index() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user || null)
    );
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });
    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-background font-inter">
      <Sidebar />
      <main className="xl:pl-80">
        <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 md:space-y-10 md:px-8 md:py-10 xl:py-14">
          <ProfileSection />
          <ObjectiveSection />
          <EducationSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <ReferencesSection />

          <footer className="flex flex-col items-center gap-3 pb-6 pt-4 text-center">
            <LeafSprig className="w-24 text-leaf-deep/70" />
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
              Wangu Ngalati · Lusaka, Zambia
            </p>
            <p className="text-xs text-muted-foreground/80">© {new Date().getFullYear()}</p>
            {user && <p className="text-xs text-muted-foreground">Signed in as {user.email}</p>}
          </footer>
        </div>
      </main>
    </div>
  );
}
