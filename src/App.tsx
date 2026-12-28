import { useMemo, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { displayNameFromEmail, isStudentEmail } from "./auth";
import { courses, projects as seedProjects } from "./data";
import { CoursePage } from "./pages/CoursePage";
import { CoursesPage } from "./pages/CoursesPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { ProfilePage } from "./pages/ProfilePage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { Shell } from "./Shell";

export function App() {
  const navigate = useNavigate();
  const [signedIn, setSignedIn] = useState(() => {
    const email = sessionStorage.getItem("lms-email");
    return (
      sessionStorage.getItem("lms-signed-in") === "1" &&
      !!email &&
      isStudentEmail(email)
    );
  });
  const [userEmail, setUserEmail] = useState(
    () => sessionStorage.getItem("lms-email") ?? "",
  );
  const [tasks, setTasks] = useState(seedProjects);
  const [submitted, setSubmitted] = useState<Record<string, string>>({});

  const courseList = useMemo(
    () => courses.map((course) => ({ id: course.id, title: course.title })),
    [],
  );

  function enter(email: string) {
    if (!isStudentEmail(email)) {
      navigate("/login", { replace: true });
      return;
    }
    sessionStorage.setItem("lms-signed-in", "1");
    sessionStorage.setItem("lms-email", email);
    setUserEmail(email);
    setSignedIn(true);
    navigate("/");
  }

  function leave() {
    sessionStorage.removeItem("lms-signed-in");
    sessionStorage.removeItem("lms-email");
    setUserEmail("");
    setSignedIn(false);
    navigate("/login");
  }

  const displayName = userEmail ? displayNameFromEmail(userEmail) : "Student";

  if (!signedIn) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage onEnter={enter} />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Shell courses={courseList} email={userEmail} name={displayName} onLeave={leave}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              tasks={tasks}
              onToggle={(id) =>
                setTasks((current) =>
                  current.map((task) =>
                    task.id === id ? { ...task, done: !task.done } : task,
                  ),
                )
              }
            />
          }
        />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route
          path="/profile"
          element={<ProfilePage name={displayName} email={userEmail} />}
        />
        <Route
          path="/courses/:courseId"
          element={
            <CoursePage
              submitted={submitted}
              onSubmit={(id) =>
                setSubmitted((current) => ({
                  ...current,
                  [id]: "Submitted",
                }))
              }
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
