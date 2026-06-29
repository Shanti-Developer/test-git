import React, { useEffect, useState } from "react";
import { lessons } from "./courseData.js";
import { Icon } from "./icons.jsx";

export default function App() {
  const [selectedLessonId, setSelectedLessonId] = useState(lessons[0].id);
  const [menuOpen, setMenuOpen] = useState(false);

  const selectedIndex = lessons.findIndex((lesson) => lesson.id === selectedLessonId);
  const selectedLesson = lessons[selectedIndex] ?? lessons[0];
  const previousLesson = lessons[selectedIndex - 1];
  const nextLesson = lessons[selectedIndex + 1];
  const progress = ((selectedIndex + 1) / lessons.length) * 100;

  function selectLesson(lessonId) {
    setSelectedLessonId(lessonId);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // keyboard navigation: ← / → between lessons
  useEffect(() => {
    function onKey(event) {
      const tag = event.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.key === "ArrowRight" && nextLesson) selectLesson(nextLesson.id);
      if (event.key === "ArrowLeft" && previousLesson) selectLesson(previousLesson.id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const slug = String(selectedLesson.number).padStart(2, "0") + "-" + selectedLesson.id;

  return (
    <div className="app-shell" data-menu={menuOpen ? "open" : "closed"}>
      <header className="topbar">
        <button
          className="menu-toggle"
          type="button"
          aria-label="Open lessons menu"
          onClick={() => setMenuOpen(true)}
        >
          <Icon name="menu" />
        </button>
        <Brand compact />
      </header>

      <button
        className="scrim"
        aria-label="Close menu"
        type="button"
        onClick={() => setMenuOpen(false)}
      />

      <aside className="sidebar">
        <Brand />

        <div className="progress">
          <div className="progress-meta">
            <span>Progress</span>
            <span>
              <b>{selectedIndex + 1}</b> / {lessons.length}
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <p className="nav-label">Lessons</p>
        <nav className="lesson-nav" aria-label="Git lessons">
          {lessons.map((lesson) => (
            <button
              className={lesson.id === selectedLesson.id ? "active" : ""}
              key={lesson.id}
              onClick={() => selectLesson(lesson.id)}
              type="button"
            >
              <span className="nav-icon">
                <Icon name={lesson.id} />
              </span>
              <span className="nav-text">
                <span className="nav-num">LESSON {String(lesson.number).padStart(2, "0")}</span>
                <span className="nav-title">{lesson.title}</span>
                <span className="nav-thai">{lesson.thaiTitle}</span>
              </span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="page">
        <div className="page-inner">
          <header className="page-header">
            <span className="crumb">
              <span className="prompt">$</span>
              <span>cd</span>
              <span className="path">~/git-academy/{slug}</span>
            </span>
            <div className="header-row">
              <span className="header-badge">
                <Icon name={selectedLesson.id} />
              </span>
              <div>
                <h1>{selectedLesson.title}</h1>
                <span className="thai-title">{selectedLesson.thaiTitle}</span>
              </div>
            </div>
          </header>

          <article className="lesson-article" key={selectedLesson.id}>
            <section className="card definition-block">
              <p className="lesson-label">Plain definition</p>
              <h2>{selectedLesson.definition}</h2>
              <p className="thai-explain">{selectedLesson.thaiExplanation}</p>
            </section>

            <FlowDiagram lesson={selectedLesson} />

            <LessonSection title="Why It Matters" thai="ทำไมเรื่องนี้สำคัญ">
              <p>{selectedLesson.whyItMatters}</p>
            </LessonSection>

            <LessonSection title="Commands" thai="คำสั่งที่เกี่ยวข้อง">
              <div className="code-list">
                {selectedLesson.commands.map((item) => (
                  <div className="code-card" key={item.command}>
                    <div className="code-meta">
                      <strong>{item.label}</strong>
                      <p>{item.explain}</p>
                    </div>
                    <Terminal code={item.command} />
                  </div>
                ))}
              </div>
            </LessonSection>

            <LessonSection title="How To Recognize It" thai="ดูจาก output ยังไง">
              <div className="status-list">
                {selectedLesson.statusExamples.map((example) => (
                  <div className="status-card" key={example.output}>
                    <pre className="status-out">
                      <code>{example.output}</code>
                    </pre>
                    <p className="status-meaning">{example.meaning}</p>
                  </div>
                ))}
              </div>
            </LessonSection>

            <section className="card note-card">
              <span className="note-icon">
                <Icon name="alert" />
              </span>
              <div>
                <p>
                  <strong>Common misunderstanding · จุดที่มักเข้าใจผิด</strong>
                </p>
                <p>{selectedLesson.commonConfusion}</p>
              </div>
            </section>

            <LessonSection
              title="What Comes Next"
              thai="ต่อไปควรรู้อะไร"
              className="next-card"
            >
              <p>{selectedLesson.nextConcept}</p>
            </LessonSection>
          </article>

          <nav className="lesson-pager" aria-label="Lesson navigation">
            <button
              className="prev"
              disabled={!previousLesson}
              onClick={() => previousLesson && selectLesson(previousLesson.id)}
              type="button"
            >
              <span className="pager-dir">← Previous</span>
              <span className="pager-title">{previousLesson?.title ?? "Start of course"}</span>
            </button>
            <button
              className="next"
              disabled={!nextLesson}
              onClick={() => nextLesson && selectLesson(nextLesson.id)}
              type="button"
            >
              <span className="pager-dir">Next →</span>
              <span className="pager-title">{nextLesson?.title ?? "End of course"}</span>
            </button>
          </nav>

          <p className="kbd-hint">
            <kbd>←</kbd> <kbd>→</kbd> to move between lessons
          </p>
        </div>
      </main>
    </div>
  );
}

function Brand({ compact }) {
  return (
    <div className="brand">
      <span className="brand-mark">$_</span>
      {!compact && (
        <span className="brand-text">
          <span className="brand-title">
            Git Academy<span className="cursor" />
          </span>
          <span className="brand-sub">git &amp; github · for beginners</span>
        </span>
      )}
      {compact && (
        <span className="brand-text">
          <span className="brand-title">Git Academy</span>
        </span>
      )}
    </div>
  );
}

function LessonSection({ title, thai, className = "", children }) {
  return (
    <section className={`card lesson-section ${className}`.trim()}>
      <div className="section-heading">
        <h2>{title}</h2>
        <span className="thai">{thai}</span>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

function FlowDiagram({ lesson }) {
  return (
    <section className="card diagram" aria-label={`${lesson.title} diagram`}>
      <div className="section-heading">
        <h2>Simple Diagram</h2>
        <span className="thai">ภาพจำง่าย ๆ</span>
      </div>
      <div className="pipeline">
        {lesson.diagram.map((item, index) => (
          <React.Fragment key={`${item.label}-${index}`}>
            <div className={`pnode tone-${item.tone ?? "neutral"}`}>
              <span className="pnode-index">{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.label}</strong>
              <span className="pnode-thai">{item.thai}</span>
            </div>
            {index < lesson.diagram.length - 1 && <div className="pconn" aria-hidden="true" />}
          </React.Fragment>
        ))}
      </div>
      <p className="diagram-caption">{lesson.diagramCaption}</p>
    </section>
  );
}

function Terminal({ code }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    });
  }

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="terminal-title">zsh — git</span>
        <button
          className={`copy-btn ${copied ? "copied" : ""}`}
          type="button"
          onClick={copy}
        >
          <Icon name={copied ? "check" : "copy"} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>
          {code.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {i > 0 && "\n"}
              <span className="pmt">$ </span>
              {line}
            </React.Fragment>
          ))}
        </code>
      </pre>
    </div>
  );
}
