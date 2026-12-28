import type { ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { student } from "./data";
import { IconBook, IconHome, IconProfile, IconResources } from "./Icons";

type CourseLink = { id: string; title: string };

const mainTabs = [
  { to: "/", label: "Home", short: "Home", icon: IconHome },
  { to: "/courses", label: "Courses", short: "Courses", icon: IconBook },
  { to: "/resources", label: "Resources", short: "Resources", icon: IconResources },
  { to: "/profile", label: "Your standing", short: "Profile", icon: IconProfile },
] as const;

function isMainActive(pathname: string, path: string) {
  if (path === "/") {
    return pathname === "/";
  }
  if (path === "/courses") {
    return pathname === "/courses" || pathname.startsWith("/courses/");
  }
  return pathname.startsWith(path);
}

export function Shell({
  courses,
  name,
  email,
  onLeave,
  children,
}: {
  courses: CourseLink[];
  name: string;
  email: string;
  onLeave: () => void;
  children: ReactNode;
}) {
  const location = useLocation();

  const courseActive = (courseId: string) =>
    location.pathname === `/courses/${courseId}`;

  return (
    <div className="app">
      <div className="pilot-banner" role="status">
        Neofficialni studentski prototip — nije Studomat ni fakultet.
      </div>
      <aside className="sidebar" aria-label="Main menu">
        <div className="sidebar-brand">
          <span className="sidebar-mark">Studio LMS</span>
          <span className="sidebar-sub">{student.programme}</span>
        </div>
        <nav className="sidebar-nav">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const active = isMainActive(location.pathname, tab.to);
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.to === "/"}
                className={() => (active ? "nav-item active" : "nav-item")}
              >
                <Icon active={active} />
                <span>{tab.label}</span>
              </NavLink>
            );
          })}
          <p className="sidebar-section">Kolegiji · {student.semester}</p>
          {courses.map((course) => (
            <NavLink
              key={course.id}
              to={`/courses/${course.id}`}
              className={() =>
                courseActive(course.id) ? "nav-item active" : "nav-item"
              }
            >
              <IconBook active={courseActive(course.id)} />
              <span>{course.title}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="sidebar-user">
            <span className="sidebar-name">{name}</span>
            <span className="sidebar-meta">{email}</span>
            <span className="sidebar-meta">{student.semester}</span>
          </div>
          <button type="button" className="text-button destructive" onClick={onLeave}>
            Sign Out
          </button>
        </div>
      </aside>

      <nav className="tab-bar" aria-label="Main menu">
        {mainTabs.map((tab) => {
          const Icon = tab.icon;
          const active = isMainActive(location.pathname, tab.to);
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === "/"}
              className={() => (active ? "nav-item active" : "nav-item")}
            >
              <Icon active={active} />
              <span>{tab.short}</span>
            </NavLink>
          );
        })}
      </nav>

      <main className="main">{children}</main>
    </div>
  );
}