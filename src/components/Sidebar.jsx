function scrollToSection(id) {
  const element = document.getElementById(id);

  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function handleAnchorClick(event, id, setActiveSection) {
  event.preventDefault();
  setActiveSection(id);
  scrollToSection(id);
  window.history.replaceState(null, "", `#${id}`);
}

export default function Sidebar({ sections, activeSection, setActiveSection }) {
  const [mainTopic, ...subtopics] = sections;

  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <p className="sidebar-kicker">Study Notes</p>
        <a
          href={`#${mainTopic.id}`}
          className={
            activeSection === mainTopic.id
              ? "sidebar-title-button sidebar-title-button-active"
              : "sidebar-title-button"
          }
          onClick={(event) =>
            handleAnchorClick(event, mainTopic.id, setActiveSection)
          }
        >
          <h1 className="sidebar-title">{mainTopic.label}</h1>
        </a>
        <nav className="sidebar-nav" aria-label="Subtopics">
          <div className="nav-group-label">Subtopics</div>
          {subtopics.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={
                activeSection === item.id ? "nav-link nav-link-active" : "nav-link"
              }
              onClick={(event) =>
                handleAnchorClick(event, item.id, setActiveSection)
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
