import { useCallback, useEffect, useRef, useState } from "react";
import { BriefSection } from "./components/BriefSection.tsx";
import { CaseStudyModal } from "./components/CaseStudyModal.tsx";
import { ClientsSection } from "./components/ClientsSection.tsx";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { Hero } from "./components/Hero.tsx";
import { PortfolioSection } from "./components/PortfolioSection.tsx";
import { ProcessAboutSection } from "./components/ProcessAboutSection.tsx";
import { ServicesSection } from "./components/ServicesSection.tsx";
import { PROJECTS } from "./data/projects.ts";
import type { ServiceId } from "./data/site.ts";
import { parseProjectHash, toProjectHash } from "./lib/projects.ts";

function findProjectByHash(hash: string) {
  const slug = parseProjectHash(hash);
  if (slug === null) {
    return null;
  }
  return PROJECTS.find((item) => item.slug === slug) ?? null;
}

export function App(): React.JSX.Element {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => {
    const found = findProjectByHash(window.location.hash);
    return found ? found.slug : null;
  });
  const [selectedServices, setSelectedServices] = useState<Array<ServiceId>>([
    "desain-logo",
  ]);
  const [hasUserEditedServices, setHasUserEditedServices] = useState(false);
  const [lastPreselectedService, setLastPreselectedService] =
    useState<ServiceId | null>(null);
  const previousUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const initialHash = window.location.hash;
    if (
      initialHash.length > 1 &&
      parseProjectHash(initialHash) === null &&
      /^#[a-zA-Z0-9_-]+$/.test(initialHash)
    ) {
      const target = document.getElementById(initialHash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }

    function handleHashChange(): void {
      const found = findProjectByHash(window.location.hash);
      setActiveSlug(found ? found.slug : null);
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const openProject = useCallback((slug: string) => {
    if (parseProjectHash(window.location.hash) === null) {
      previousUrlRef.current =
        window.location.pathname + window.location.search + window.location.hash;
    }
    setActiveSlug(slug);
    const nextHash = toProjectHash(slug);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }
  }, []);

  const closeProject = useCallback(() => {
    setActiveSlug(null);
    if (parseProjectHash(window.location.hash) !== null) {
      const fallbackUrl =
        previousUrlRef.current ??
        window.location.pathname + window.location.search;
      previousUrlRef.current = null;
      window.history.replaceState(null, "", fallbackUrl);
    }
  }, []);

  const toggleBriefService = useCallback((serviceId: ServiceId) => {
    setHasUserEditedServices(true);
    setLastPreselectedService(null);
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((item) => item !== serviceId)
        : [...prev, serviceId],
    );
  }, []);

  const selectServiceAndScroll = useCallback(
    (serviceId: ServiceId) => {
      setActiveSlug(null);
      setSelectedServices((prev) => {
        if (!hasUserEditedServices) {
          return [serviceId];
        }
        return prev.includes(serviceId) ? prev : [...prev, serviceId];
      });
      setLastPreselectedService(serviceId);
      window.history.replaceState(null, "", "#kontak");
      const target = document.getElementById("kontak");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [hasUserEditedServices],
  );

  const resetServicesToDefault = useCallback(() => {
    setHasUserEditedServices(false);
    setLastPreselectedService(null);
    setSelectedServices(["desain-logo"]);
  }, []);

  const activeProject =
    activeSlug !== null
      ? (PROJECTS.find((item) => item.slug === activeSlug) ?? null)
      : null;

  return (
    <>
      <Header />
      <main>
        <Hero onOpenProject={openProject} />
        <PortfolioSection
          onOpenProject={openProject}
          onSelectServiceAndScroll={selectServiceAndScroll}
        />
        <ClientsSection onOpenProject={openProject} />
        <ServicesSection onSelectService={selectServiceAndScroll} />
        <ProcessAboutSection />
        <BriefSection
          lastPreselectedService={lastPreselectedService}
          onResetServices={resetServicesToDefault}
          onToggleService={toggleBriefService}
          selectedServices={selectedServices}
        />
      </main>
      <Footer />
      <FloatingWhatsApp hidden={activeProject !== null} />
      <CaseStudyModal
        onClose={closeProject}
        onConsultService={selectServiceAndScroll}
        onNavigateProject={openProject}
        project={activeProject}
      />
    </>
  );
}
