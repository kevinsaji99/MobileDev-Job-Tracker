import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Application, ApplicationValues } from "../schemas/applicationSchema";
import { loadApplications, saveApplications } from "../storage/applicationsStorage";

// everything a screen can read or call on the shared list
type ApplicationsContextValue = {
  applications: Application[];
  loading: boolean;
  addApplication: (values: ApplicationValues) => Promise<void>;
  updateApplication: (id: string, values: ApplicationValues) => Promise<void>;
  removeApplication: (id: string) => Promise<void>;
  getApplication: (id: string) => Application | undefined;
};

// undefined means it's being used outside the provider
const ApplicationsContext = createContext<ApplicationsContextValue | undefined>(undefined);

export function ApplicationsProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  // load the saved list once on startup
  useEffect(() => {
    async function load() {
      try {
        const saved = await loadApplications();
        setApplications(saved);
      } finally {
        // in finally so the spinner stops even if loading fails
        setLoading(false);
      }
    }
    load();
  }, []);

  // each change saves the new array before setApplications, so if saving throws
  // the screen doesn't change and pressing Save again can't create a duplicate

  // timestamp id is simple and unique enough for one person's list
  async function addApplication(values: ApplicationValues) {
    const item: Application = { ...values, id: Date.now().toString() };
    const next = [...applications, item];
    await saveApplications(next);
    setApplications(next);
  }

  // keeps the same id, so editing never creates a duplicate
  async function updateApplication(id: string, values: ApplicationValues) {
    const next = applications.map((app) => (app.id === id ? { ...values, id } : app));
    await saveApplications(next);
    setApplications(next);
  }

  async function removeApplication(id: string) {
    const next = applications.filter((app) => app.id !== id);
    await saveApplications(next);
    setApplications(next);
  }

  function getApplication(id: string) {
    return applications.find((app) => app.id === id);
  }

  return (
    <ApplicationsContext.Provider
      value={{
        applications,
        loading,
        addApplication,
        updateApplication,
        removeApplication,
        getApplication,
      }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
}

// throws a clear error if the provider is missing from _layout.tsx
export function useApplications() {
  const context = useContext(ApplicationsContext);
  if (context === undefined) {
    throw new Error("useApplications must be used inside an ApplicationsProvider");
  }
  return context;
}
