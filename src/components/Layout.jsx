import Sidebar from "./Sidebar";

export default function Layout({
  sections,
  activeSection,
  setActiveSection,
  children,
}) {
  return (
    <div className="app-shell">
      <Sidebar
        sections={sections}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <main className="content-area">
        {children}
      </main>
    </div>
  );
}
