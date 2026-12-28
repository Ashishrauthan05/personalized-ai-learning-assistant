import { useEffect, useMemo, useState } from 'react';
import { askTutor, deleteResource, getAdminContent, getDashboard, getHealth, getIntroQuiz, getResource, getResources, getSubjectProgress, getSubjects, getTutorStatus, submitIntroQuiz, uploadResource, uploadStudentResource } from './api.js';
import { demoDashboard, flashcards } from './demoData.js';

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { id: 'tutor', label: 'AI Tutor', icon: 'message' },
  { id: 'quiz', label: 'Quizzes', icon: 'quiz' },
  { id: 'flashcards', label: 'Flashcards', icon: 'cards' },
  { id: 'progress', label: 'Progress', icon: 'trend' },
  { id: 'profile', label: 'My profile', icon: 'user' },
  { id: 'content', label: 'Admin content', icon: 'book' }
];

function Icon({ name, size = 20, strokeWidth = 1.8 }) {
  const shapes = {
    grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
    message: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-2.5 2v-5.2A7.5 7.5 0 1 1 20 11.5Z" /><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" /></>,
    quiz: <><rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M9 8h6M9 12h2M14 12h1M9 16h6" /></>,
    cards: <><rect x="4" y="5" width="13" height="15" rx="2" /><path d="M8 3.5h10a2 2 0 0 1 2 2v11" /><path d="M8 10h5M8 14h5" /></>,
    trend: <><path d="M4 19.5h16" /><path d="m5 15 4-4 3 2 6-7" /><path d="M14.5 6H18v3.5" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4.2 4.2" /></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    arrow: <><path d="M4 12h15M13 6l6 6-6 6" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    left: <path d="m15 18-6-6 6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
    sparkle: <><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h7M8 10h7" /></>,
    play: <path d="m9 6 10 6-10 6V6Z" />,
    check: <path d="m5 12 4.5 4.5L19 7" />,
    send: <><path d="m21 3-7.5 18-3.6-7.1L3 10.5 21 3Z" /><path d="M10 14 21 3" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    leaf: <><path d="M20.5 3.5c-9 0-15 3.5-15 10a6.5 6.5 0 0 0 6.5 6.5c6.5 0 8.5-7.5 8.5-16.5Z" /><path d="M4 21c2-5 6-8 12-11" /></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.7 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.3-3" /></>,
    calendar: <><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 9h17" /></>
  };

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {shapes[name] || shapes.sparkle}
    </svg>
  );
}

function Sidebar({ activePage, onNavigate, open, onClose }) {
  return (
    <>
      {open && <button className="mobile-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside className={'sidebar' + (open ? ' sidebar-open' : '')}>
        <div className="brand">
          <span className="brand-mark"><Icon name="leaf" size={21} /></span>
          <span className="brand-name">learnwise<span className="brand-dot">.</span></span>
          <button className="icon-button sidebar-close" aria-label="Close menu" onClick={onClose}><Icon name="close" /></button>
        </div>

        <div className="course-switcher">
          <span className="course-avatar">CS</span>
          <span className="course-label"><small>YOUR COURSE</small><strong>Intro to CS</strong></span>
          <Icon name="chevron" size={16} />
        </div>

        <p className="sidebar-section-label">LEARN</p>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={'nav-item' + (activePage === item.id ? ' nav-item-active' : '')}
              onClick={() => { onNavigate(item.id); onClose(); }}
              aria-current={activePage === item.id ? 'page' : undefined}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.id === 'tutor' && <span className="nav-new">NEW</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon"><Icon name="sparkle" size={18} /></div>
            <strong>Small steps add up</strong>
            <p>You’re building a learning habit. Keep going!</p>
            <div className="tip-progress"><span /></div>
            <small>5 day streak <span>·</span> lovely work</small>
          </div>
          <button className="sidebar-profile" onClick={() => { onNavigate('profile'); onClose(); }}>
            <span className="avatar">S</span>
            <span className="profile-mini"><strong>Student</strong><small>Learning space</small></span>
            <span className="profile-more">···</span>
          </button>
        </div>
      </aside>
    </>
  );
}

function Topbar({ activePage, backendStatus, onMenu }) {
  const current = navigation.find((item) => item.id === activePage);
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" aria-label="Open menu" onClick={onMenu}><Icon name="menu" /></button>
      <div className="breadcrumb"><span>My learning</span><Icon name="chevron" size={14} /><strong>{current?.label || 'Dashboard'}</strong></div>
      <div className="topbar-actions">
        <span className={'connection-status ' + (backendStatus === 'connected' ? 'status-connected' : backendStatus === 'offline' ? 'status-offline' : '')}>
          <span className="status-dot" />
          {backendStatus === 'checking' ? 'Connecting' : backendStatus === 'connected' ? 'Demo API online' : backendStatus === 'offline' ? 'API offline' : 'Demo mode'}
        </span>
        <button className="icon-button top-icon" aria-label="Notifications"><Icon name="bell" size={19} /><i /></button>
        <span className="avatar top-avatar">S</span>
      </div>
    </header>
  );
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function StatCard({ icon, label, value, footnote, tone }) {
  return (
    <article className="stat-card">
      <div className={'stat-icon tone-' + tone}><Icon name={icon} size={19} /></div>
      <div className="stat-copy"><span>{label}</span><strong>{value}</strong><small>{footnote}</small></div>
      <span className="stat-trend"><Icon name="trend" size={14} /></span>
    </article>
  );
}

function DashboardPage({ data, onNavigate }) {
  const goalPercent = Math.min(100, Math.round((data.weeklyMinutes / data.weeklyGoalMinutes) * 100));
  return (
    <div className="page-stack">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">YOUR STUDY SPACE</p>
          <h1>Good morning, learner <span className="wave">✦</span></h1>
          <p className="page-description">A little progress today makes a big difference tomorrow.</p>
        </div>
        <button className="button button-secondary" onClick={() => onNavigate('progress')}><Icon name="calendar" size={17} /> View weekly plan</button>
      </div>

      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-kicker"><Icon name="sparkle" size={15} /> YOUR LEARNING SPACE</span>
          <h2>Make today a<br />good study day.</h2>
          <p>Pick up where you left off and keep your momentum going.</p>
          <button className="button button-light" onClick={() => onNavigate('quiz')}>Continue learning <Icon name="arrow" size={17} /></button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-sun" />
          <div className="hero-book"><Icon name="book" size={56} strokeWidth={1.2} /></div>
          <span className="hero-spark spark-one">✳</span>
          <span className="hero-spark spark-two">✦</span>
          <span className="hero-spark spark-three">·</span>
        </div>
        <div className="hero-corner">01 <span>/</span> 04</div>
      </section>

      <section className="stats-grid" aria-label="Learning summary">
        <StatCard icon="clock" label="Study time this week" value={Math.floor(data.weeklyMinutes / 60) + 'h ' + (data.weeklyMinutes % 60) + 'm'} footnote="Your weekly learning time" tone="mint" />
        <StatCard icon="leaf" label="Learning streak" value={data.streakDays + ' days'} footnote="You’re showing up!" tone="peach" />
        <StatCard icon="target" label="Average quiz score" value={data.averageScore + '%'} footnote={data.quizzesTaken + ' quizzes completed'} tone="lavender" />
      </section>

      <div className="dashboard-grid">
        <section className="panel activity-panel">
          <div className="panel-heading">
            <div><h2>Your activity</h2><p>Keep a gentle rhythm this week.</p></div>
            <button className="select-pill">This week <span>⌄</span></button>
          </div>
          <div className="chart-summary"><strong>{data.weeklyMinutes}<span> min</span></strong><small><span className="positive-dot" /> +18% <em>vs last week</em></small></div>
          <div className="activity-chart" role="img" aria-label="Study minutes by day this week">
            {data.weeklyActivity.map((day) => (
              <div className="chart-column" key={day.day}>
                <div className="chart-bar-track"><span className={day.minutes === 0 ? 'chart-bar chart-bar-empty' : 'chart-bar'} style={{ height: Math.max(3, (day.minutes / 48) * 100) + '%' }} /></div>
                <small>{day.day}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="panel goal-panel">
          <div className="panel-heading"><div><h2>Weekly goal</h2><p>Steady is the way to go.</p></div><span className="panel-icon"><Icon name="target" size={18} /></span></div>
          <div className="goal-ring" style={{ '--goal': goalPercent + '%' }}>
            <div><strong>{goalPercent}%</strong><span>of your goal</span></div>
          </div>
          <p className="goal-caption"><strong>{data.weeklyMinutes} min</strong> of {data.weeklyGoalMinutes} min</p>
          <p className="goal-encouragement">You’re doing great. Just {Math.max(0, data.weeklyGoalMinutes - data.weeklyMinutes)} minutes to go!</p>
        </section>
      </div>

      <section className="section-block">
        <div className="section-title-row">
          <div><p className="eyebrow">YOUR LEARNING PATH</p><h2>Topics you’re exploring</h2></div>
          <button className="text-button" onClick={() => onNavigate('progress')}>See all topics <Icon name="arrow" size={16} /></button>
        </div>
        <div className="topic-grid">
          {data.topics.slice(0, 4).map((topic) => <TopicCard key={topic.id} topic={topic} />)}
        </div>
      </section>

      <div className="dashboard-grid lower-grid">
        <section className="recommendation-card">
          <div className="recommendation-orb"><Icon name="sparkle" size={20} /></div>
          <div className="recommendation-copy">
            <span className="recommendation-label">PICKED FOR YOU</span>
            <h2>{data.recommendation.title}</h2>
            <p>{data.recommendation.detail}</p>
            <button className="text-button" onClick={() => onNavigate('quiz')}>Start a quick practice <Icon name="arrow" size={16} /></button>
          </div>
          <span className="duration-pill"><Icon name="clock" size={14} /> {data.recommendation.duration}</span>
        </section>
        <section className="panel recent-panel">
          <div className="panel-heading"><div><h2>Recent activity</h2><p>Your learning, at a glance.</p></div><button className="icon-button subtle-icon" aria-label="More activity options">···</button></div>
          <div className="activity-list">
            {data.recentActivity.slice(0, 3).map((activity, index) => (
              <div className="activity-item" key={activity.title + index}>
                <span className={'activity-symbol activity-' + activity.type}><Icon name={activity.type === 'quiz' ? 'quiz' : activity.type === 'cards' ? 'cards' : 'book'} size={17} /></span>
                <span className="activity-text"><strong>{activity.title}</strong><small>{activity.detail}</small></span>
                <time>{activity.time}</time>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function TopicCard({ topic }) {
  return (
    <article className="topic-card">
      <div className="topic-card-top"><span className={'topic-symbol topic-' + topic.color}><Icon name="book" size={18} /></span><span className="topic-percent">{topic.mastery}%</span></div>
      <p>{topic.category}</p>
      <h3>{topic.name}</h3>
      <div className="progress-track"><span className={'progress-fill fill-' + topic.color} style={{ width: topic.mastery + '%' }} /></div>
      <small>{topic.completed} of {topic.total} lessons</small>
    </article>
  );
}

function TutorPage({ data }) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([{
    role: 'assistant',
    text: 'Ask a question about your course. I will look for the closest lesson passages and adapt the explanation to your progress.',
    sources: []
  }]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('tutor');
  const [subjects, setSubjects] = useState([]);
  const [subjectProgress, setSubjectProgress] = useState([]);
  const [resources, setResources] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState('');
  const [tutorStatus, setTutorStatus] = useState(null);
  const [librarySearch, setLibrarySearch] = useState('');
  const [selectedResource, setSelectedResource] = useState(null);
  const [resourceError, setResourceError] = useState('');
  const [loadingResource, setLoadingResource] = useState(false);
  const [studentUploadBusy, setStudentUploadBusy] = useState(false);
  const [studentUploadNotice, setStudentUploadNotice] = useState('');
  const [studentUploadError, setStudentUploadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled([getSubjects(), getResources(), getTutorStatus()]).then((results) => {
      if (cancelled) return;
      if (results[0].status === 'fulfilled') {
        setSubjects(results[0].value.subjects || []);
        setSelectedSubjectId(String(results[0].value.subjects?.[0]?.id || ''));
      }
      if (results[1].status === 'fulfilled') setResources(results[1].value.resources || []);
      if (results[2].status === 'fulfilled') setTutorStatus(results[2].value);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!/^\d+$/.test(selectedSubjectId)) {
      setSubjectProgress([]);
      return undefined;
    }
    let cancelled = false;
    getSubjectProgress(selectedSubjectId)
      .then((result) => { if (!cancelled) setSubjectProgress(result.topics || []); })
      .catch(() => { if (!cancelled) setSubjectProgress([]); });
    return () => { cancelled = true; };
  }, [selectedSubjectId]);

  const selectedSubject = subjects.find((subject) => String(subject.id) === selectedSubjectId);
  const progressForSubject = selectedSubject?.id === 'demo-intro-cs' ? data.topics : subjectProgress;
  const visibleResources = resources.filter((resource) => {
    const selectedSubjectMatches = !selectedSubjectId || String(resource.subject_id || '') === selectedSubjectId || resource.id.startsWith('demo-');
    const term = librarySearch.trim().toLowerCase();
    const matchesTerm = !term || `${resource.title} ${resource.source_name || ''} ${resource.subject_name || ''} ${resource.preview || ''}`.toLowerCase().includes(term);
    return selectedSubjectMatches && matchesTerm;
  });

  async function openResource(resource) {
    setResourceError('');
    setLoadingResource(true);
    try {
      if (String(resource.id).startsWith('demo-')) {
        setSelectedResource({ ...resource, content: resource.preview });
      } else {
        const result = await getResource(resource.id);
        setSelectedResource(result.resource);
      }
    } catch (openError) {
      setResourceError(openError.message);
    } finally {
      setLoadingResource(false);
    }
  }

  async function sendQuestion(value) {
    const text = value.trim();
    if (!text || sending) return;
    setQuestion('');
    setError('');
    setMessages((current) => [...current, { role: 'student', text }]);
    setSending(true);
    try {
      const result = await askTutor(text, {
        subjectId: selectedSubjectId,
        topicId: selectedTopicId,
        progress: progressForSubject
      });
      setMessages((current) => [...current, {
        role: 'assistant',
        text: result.answer,
        sources: result.sources || [],
        mode: result.mode,
        progressUsed: result.progressUsed
      }]);
    } catch (sendError) {
      setError(sendError.message + ' Make sure MySQL and the configured Ollama models are running.');
    } finally {
      setSending(false);
    }
  }

  async function handleStudentFiles(event) {
    const input = event.currentTarget;
    const chosenFiles = Array.from(input.files || []);
    if (!chosenFiles.length) return;
    setStudentUploadNotice('');
    setStudentUploadError('');
    if (!selectedSubjectId || !/^\d+$/.test(selectedSubjectId)) {
      setStudentUploadError('Choose a database subject before uploading a file.');
      input.value = '';
      return;
    }
    const oversized = chosenFiles.find((file) => file.size > 12 * 1024 * 1024);
    if (oversized) {
      setStudentUploadError(`${oversized.name} is larger than the 12 MB per-file limit.`);
      input.value = '';
      return;
    }
    setStudentUploadBusy(true);
    setStudentUploadError('');
    setStudentUploadNotice('');
    const uploaded = [];
    const failed = [];
    try {
      for (const file of chosenFiles) {
        try {
          const result = await uploadStudentResource({ subjectId: selectedSubjectId, file });
          uploaded.push(result.resource);
        } catch (uploadError) {
          failed.push(`${file.name}: ${uploadError.message}`);
        }
      }
      if (uploaded.length) {
        setActiveSection('library');
        setStudentUploadNotice(`${uploaded.length} file${uploaded.length === 1 ? '' : 's'} added to your private AI Tutor content.`);
        const result = await getResources();
        setResources(result.resources || []);
      }
      if (failed.length) setStudentUploadError(`${failed.length} file${failed.length === 1 ? '' : 's'} could not be added. ${failed[0]}`);
    } catch (uploadError) {
      setStudentUploadError(uploadError.message || 'Could not refresh your course content.');
    } finally {
      input.value = '';
      setStudentUploadBusy(false);
    }
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="LEARN THROUGH CONVERSATION" title="AI Tutor" description="Ask questions and explore ideas at your own pace." />
      <div className="tutor-tabs" role="tablist" aria-label="AI Tutor sections">
        <button className={'button ' + (activeSection === 'tutor' ? 'button-primary' : 'button-secondary')} role="tab" aria-selected={activeSection === 'tutor'} onClick={() => setActiveSection('tutor')}><Icon name="message" size={16} /> Ask tutor</button>
        <button className={'button ' + (activeSection === 'library' ? 'button-primary' : 'button-secondary')} role="tab" aria-selected={activeSection === 'library'} onClick={() => setActiveSection('library')}><Icon name="book" size={16} /> Course content <span className="content-count">{resources.length}</span></button>
        <label className={'button button-secondary student-upload-picker' + (studentUploadBusy ? ' is-loading' : '')}><Icon name="book" size={15} />{studentUploadBusy ? 'Adding files…' : 'Add PDF / files'}<input type="file" multiple accept=".pdf,.docx,.txt,.md,.markdown,.csv,.json,.html,.htm,.xml,.yaml,.yml,.log" onChange={handleStudentFiles} disabled={studentUploadBusy} aria-label="Add files to your private AI Tutor content" /></label>
      </div>
      {studentUploadError && <p className="admin-message admin-message-error">{studentUploadError}</p>}
      {studentUploadNotice && <p className="admin-message admin-message-success">{studentUploadNotice}</p>}

      {activeSection === 'tutor' ? <div className="tutor-layout">
        <section className="panel chat-panel">
          <div className="chat-header"><span className="tutor-avatar"><Icon name="sparkle" size={20} /></span><div><strong>Learnwise tutor</strong><small><span className="status-dot" />{tutorStatus?.ollamaReady ? 'Semantic RAG is ready' : tutorStatus?.mode === 'mysql-rag' ? 'Start Ollama models to answer with RAG' : 'Demo notes available'}</small></div><span className="demo-badge">{tutorStatus?.ollamaReady ? 'RAG READY' : 'TUTOR'}</span></div>
          <div className="tutor-context-row">
            <label><span>Subject</span><select value={selectedSubjectId} onChange={(event) => { setSelectedSubjectId(event.target.value); setSelectedTopicId(''); }}><option value="">Choose a subject</option>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></label>
            <label><span>Focus topic</span><select value={selectedTopicId} onChange={(event) => setSelectedTopicId(event.target.value)}><option value="">All topics</option>{progressForSubject.map((topic) => <option key={topic.id} value={topic.id}>{topic.name} · {topic.mastery}%</option>)}</select></label>
          </div>
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div className={'chat-message message-' + message.role} key={index}>
                {message.role === 'assistant' && <span className="message-avatar"><Icon name="sparkle" size={15} /></span>}
                <div className="message-body">
                  <p>{message.text}</p>
                  {message.sources?.length > 0 && <div className="source-chips">{message.sources.map((source, sourceIndex) => <span key={(source.resource_id || source.title) + '-' + (source.section || sourceIndex)}><Icon name="book" size={13} /> {source.title} · {source.section}{source.source ? ' · ' + source.source : ''}</span>)}</div>}
                  {message.progressUsed && <small className="progress-context-note">Explanation adapted to your subject progress</small>}
                </div>
              </div>
            ))}
            {sending && <div className="chat-message message-assistant"><span className="message-avatar"><Icon name="sparkle" size={15} /></span><div className="message-body typing"><i /><i /><i /></div></div>}
          </div>
          <div className="chat-composer-wrap">
            {error && <p className="inline-error">{error}</p>}
            <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); sendQuestion(question); }}>
              <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask a question about your course..." aria-label="Ask the tutor a question" maxLength="1000" />
              <button type="submit" className="send-button" aria-label="Send question" disabled={!question.trim() || sending}><Icon name="send" size={18} /></button>
            </form>
            <p className="composer-footnote"><Icon name="book" size={13} />{tutorStatus?.mode === 'mysql-rag' ? `Questions use similarity search over ${selectedSubject?.name || 'course'} materials and your progress.` : 'Using the included demo notes until MySQL course materials are uploaded.'}</p>
          </div>
        </section>
        <aside className="tutor-side">
          <section className="panel prompt-panel">
            <p className="eyebrow">TRY ASKING</p>
            <h2>Not sure where to start?</h2>
            <div className="suggested-questions">
              {['What is an algorithm?', 'How do loops work?', 'What does binary mean?', 'What is HTML used for?'].map((item) => (
                <button key={item} onClick={() => sendQuestion(item)}>{item}<Icon name="arrow" size={15} /></button>
              ))}
            </div>
          </section>
          <div className="privacy-note"><span><Icon name="leaf" size={18} /></span><p><strong>Learning, at your pace</strong><br />The tutor checks your progress in this subject and adjusts its examples and detail.</p></div>
        </aside>
      </div> : <div className="library-layout">
        <section className="panel resource-library-panel">
          <div className="panel-heading"><div><h2>Course content</h2><p>Documents and lesson notes available to the similarity search.</p></div><span className="resource-total">{resources.length} materials</span></div>
          <input className="library-search" value={librarySearch} onChange={(event) => setLibrarySearch(event.target.value)} placeholder="Search files and lessons" aria-label="Search course materials" />
          {resourceError && <p className="inline-error">{resourceError}</p>}
          <div className="resource-list">
            {visibleResources.map((resource) => <button key={resource.id} className={'resource-list-item' + (selectedResource?.id === resource.id ? ' resource-list-item-active' : '')} onClick={() => openResource(resource)}>
              <span className="resource-file-icon"><Icon name="book" size={17} /></span><span className="resource-list-copy"><strong>{resource.title}</strong><small>{resource.subject_name || 'Course'} · {resource.source_name || 'Course notes'}</small><span>{resource.preview}</span></span><Icon name="chevron" size={16} />
            </button>)}
            {!visibleResources.length && <div className="resource-empty">{resources.length ? 'No course material matches this search.' : 'No files yet. Add your own files above, or use material shared by your administrator.'}</div>}
          </div>
        </section>
        <aside className="panel resource-detail-panel">
          {loadingResource ? <div className="empty-state"><span className="loader" /><p>Opening lesson…</p></div> : selectedResource ? <>
            <p className="eyebrow">{selectedResource.subject_name || 'COURSE MATERIAL'}</p><h2>{selectedResource.title}</h2><small>{selectedResource.source_name || 'Included course notes'}</small>
            <div className="resource-full-text">{selectedResource.content}</div>
            <button className="button button-primary" onClick={() => { setSelectedSubjectId(String(selectedResource.subject_id || selectedSubjectId)); setActiveSection('tutor'); }}>Ask about this subject <Icon name="arrow" size={15} /></button>
          </> : <div className="resource-empty-state"><span className="resource-file-icon"><Icon name="book" size={20} /></span><h2>Choose a lesson</h2><p>Open a document to read it, then ask the tutor about the subject.</p></div>}
        </aside>
      </div>}
    </div>
  );
}

function QuizPage({ quiz, onSubmit, lastAttempt, onRetake, loading }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const current = quiz?.questions?.[questionIndex];
  const selected = current ? answers[current.id] : null;

  useEffect(() => {
    setQuestionIndex(0);
    setAnswers({});
  }, [quiz?.id]);

  async function finishQuiz() {
    setSubmitting(true);
    setError('');
    try {
      await onSubmit(Object.entries(answers).map(([questionId, selectedOptionId]) => ({ questionId, selectedOptionId })));
    } catch (submitError) {
      setError(submitError.message + ' Make sure the backend is running.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="empty-state panel"><span className="loader" /><p>Loading your quiz…</p></div>;
  if (!quiz) return <div className="empty-state panel"><Icon name="quiz" size={28} /><h2>Quiz unavailable</h2><p>Start the backend server, then reload this page.</p></div>;

  if (lastAttempt) {
    return (
      <div className="page-stack">
        <PageHeading eyebrow="QUIZ COMPLETE" title="Nice work showing up." description="Review the explanations and use this result to choose what to practice next." />
        <section className="result-card">
          <span className="result-icon"><Icon name="check" size={22} /></span>
          <p className="eyebrow">YOUR RESULT</p>
          <strong className="result-score">{lastAttempt.score}%</strong>
          <p className="result-caption">{lastAttempt.correctCount} of {lastAttempt.questionCount} answers correct</p>
          <p className="result-recommendation">{lastAttempt.recommendation}</p>
          <button className="button button-primary" onClick={() => { setQuestionIndex(0); setAnswers({}); onRetake(); }}><Icon name="refresh" size={16} /> Try again</button>
        </section>
        <section className="section-block result-review">
          <div className="section-title-row"><div><p className="eyebrow">LEARN FROM EACH ANSWER</p><h2>Answer review</h2></div></div>
          <div className="review-list">
            {lastAttempt.attempt.results.map((result, index) => {
              const question = quiz.questions.find((item) => item.id === result.questionId);
              const correct = question?.options.find((option) => option.id === result.correctOptionId);
              return (
                <article className="review-item panel" key={result.questionId}>
                  <span className={result.correct ? 'review-mark review-correct' : 'review-mark review-wrong'}><Icon name={result.correct ? 'check' : 'close'} size={15} /></span>
                  <div><small>QUESTION {index + 1}</small><h3>{question?.prompt}</h3><p>{result.explanation}</p>{!result.correct && <span className="correct-answer">Correct answer: {correct?.text}</span>}</div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="A LITTLE PRACTICE GOES A LONG WAY" title="Quick knowledge check" description="Five questions to help you see what is sticking." />
      <div className="quiz-layout">
        <section className="quiz-main panel">
          <div className="quiz-topline"><span className="quiz-label"><Icon name="quiz" size={17} /> {quiz.title}</span><span className="quiz-time"><Icon name="clock" size={15} /> {quiz.estimatedMinutes} min</span></div>
          <div className="quiz-progress-label"><span>Question {questionIndex + 1} of {quiz.questions.length}</span><span>{Math.round(((questionIndex + 1) / quiz.questions.length) * 100)}%</span></div>
          <div className="progress-track quiz-progress"><span className="progress-fill fill-sage" style={{ width: ((questionIndex + 1) / quiz.questions.length) * 100 + '%' }} /></div>
          <div className="question-area">
            <span className="question-number">0{questionIndex + 1}</span>
            <h2>{current?.prompt}</h2>
            <div className="answer-options">
              {current?.options.map((option, index) => (
                <button className={'answer-option' + (selected === option.id ? ' answer-selected' : '')} key={option.id} onClick={() => setAnswers((currentAnswers) => ({ ...currentAnswers, [current.id]: option.id }))}>
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option.text}</span>{selected === option.id && <span className="option-check"><Icon name="check" size={15} /></span>}
                </button>
              ))}
            </div>
          </div>
          {error && <p className="inline-error">{error}</p>}
          <div className="quiz-footer">
            <button className="button button-secondary" onClick={() => setQuestionIndex(Math.max(0, questionIndex - 1))} disabled={questionIndex === 0}><Icon name="left" size={16} /> Previous</button>
            {questionIndex < quiz.questions.length - 1
              ? <button className="button button-primary" onClick={() => setQuestionIndex(questionIndex + 1)} disabled={!selected}>Next question <Icon name="arrow" size={16} /></button>
              : <button className="button button-primary" onClick={finishQuiz} disabled={!selected || submitting}>{submitting ? 'Saving…' : 'Finish quiz'} <Icon name="check" size={16} /></button>}
          </div>
        </section>
        <aside className="quiz-aside">
          <section className="panel quiz-note"><span className="note-icon"><Icon name="sparkle" size={18} /></span><h3>Go at your own pace</h3><p>This is a practice check, not a grade. Read each question carefully and choose the answer that makes the most sense.</p></section>
          <div className="quiz-progress-card"><span><Icon name="target" size={18} /></span><strong>{Object.keys(answers).length} of {quiz.questions.length}</strong><small>questions answered</small><div className="progress-track"><span className="progress-fill fill-lavender" style={{ width: (Object.keys(answers).length / quiz.questions.length) * 100 + '%' }} /></div></div>
        </aside>
      </div>
    </div>
  );
}

function FlashcardsPage() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = flashcards[index];

  function move(amount) {
    setIndex((current) => (current + amount + flashcards.length) % flashcards.length);
    setFlipped(false);
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="A LIGHT REVISION SESSION" title="Flashcards" description="Recall the idea first, then flip the card to check yourself." />
      <div className="flashcard-layout">
        <section className="flashcard-stage">
          <div className="flashcard-count"><span>INTRO TO CS</span><strong>{String(index + 1).padStart(2, '0')} <small>/ {String(flashcards.length).padStart(2, '0')}</small></strong></div>
          <button className={'flashcard' + (flipped ? ' flashcard-flipped' : '')} onClick={() => setFlipped(!flipped)} aria-label="Flip flashcard">
            <span className="flashcard-symbol"><Icon name={flipped ? 'check' : 'sparkle'} size={20} /></span>
            <span className="flashcard-label">{flipped ? 'THE ANSWER' : 'THINK ABOUT IT'}</span>
            <strong>{flipped ? card.back : card.front}</strong>
            <span className="flashcard-flip-hint">Click to {flipped ? 'see question' : 'reveal answer'}</span>
          </button>
          <div className="flashcard-controls"><button className="round-control" onClick={() => move(-1)} aria-label="Previous flashcard"><Icon name="left" /></button><span>{index + 1} / {flashcards.length}</span><button className="round-control" onClick={() => move(1)} aria-label="Next flashcard"><Icon name="chevron" /></button></div>
        </section>
        <aside className="flashcard-aside">
          <section className="panel flashcard-help"><span className="note-icon"><Icon name="leaf" size={18} /></span><h2>Make it stick</h2><p>Try saying the answer out loud before flipping. Retrieving an idea from memory is a useful way to practice.</p><div className="soft-divider" /><small><Icon name="clock" size={14} /> About 3 minutes</small></section>
          <div className="card-set-summary"><strong>Computer science foundations</strong><span>{flashcards.length} cards <i /> Beginner</span></div>
        </aside>
      </div>
    </div>
  );
}

function ProgressPage({ data }) {
  const strongest = useMemo(() => [...data.topics].sort((left, right) => right.mastery - left.mastery)[0], [data.topics]);
  const nextTopic = useMemo(() => [...data.topics].sort((left, right) => left.mastery - right.mastery)[0], [data.topics]);
  return (
    <div className="page-stack">
      <PageHeading eyebrow="YOUR LEARNING JOURNEY" title="Progress & insights" description="A clear picture of what you’ve practiced and where to focus next." />
      <section className="progress-summary-grid">
        <div className="insight-card insight-green"><span className="insight-icon"><Icon name="trend" /></span><small>OVERALL MASTERY</small><strong>{Math.round(data.topics.reduce((sum, topic) => sum + topic.mastery, 0) / data.topics.length)}%</strong><p>Across {data.topics.length} learning topics</p></div>
        <div className="insight-card insight-lilac"><span className="insight-icon"><Icon name="leaf" /></span><small>YOUR STRONGEST TOPIC</small><strong className="insight-topic-name">{strongest?.name}</strong><p>{strongest?.mastery}% mastery so far</p></div>
        <div className="insight-card insight-peach"><span className="insight-icon"><Icon name="target" /></span><small>GOOD NEXT FOCUS</small><strong className="insight-topic-name">{nextTopic?.name}</strong><p>Try a short practice session</p></div>
      </section>
      <section className="panel mastery-panel">
        <div className="panel-heading"><div><h2>Topic mastery</h2><p>Progress estimates update as you complete practice quizzes.</p></div><span className="mastery-legend"><i /> Current estimate</span></div>
        <div className="mastery-list">
          {data.topics.map((topic) => (
            <div className="mastery-row" key={topic.id}>
              <span className={'topic-symbol topic-' + topic.color}><Icon name="book" size={17} /></span>
              <div className="mastery-copy"><strong>{topic.name}</strong><small>{topic.completed} of {topic.total} lessons</small></div>
              <div className="mastery-track"><span className={'progress-fill fill-' + topic.color} style={{ width: topic.mastery + '%' }} /></div>
              <strong className="mastery-value">{topic.mastery}%</strong>
            </div>
          ))}
        </div>
      </section>
      <div className="insight-note"><span><Icon name="sparkle" size={19} /></span><p><strong>A helpful next step</strong><br />{data.recommendation.detail}</p></div>
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="page-stack">
      <PageHeading eyebrow="YOUR LEARNING SPACE" title="My profile" description="A few details help shape a learning experience that feels right for you." />
      <div className="profile-layout">
        <section className="panel profile-card">
          <div className="profile-banner"><span className="profile-large-avatar">S</span><div><h2>Student</h2><p>Introduction to Computer Science</p></div><span className="profile-level">BEGINNER</span></div>
          <div className="profile-details">
            <div><small>COURSE</small><strong>Introduction to Computer Science</strong></div>
            <div><small>LEARNING LEVEL</small><strong>Beginner</strong></div>
            <div><small>LEARNING PREFERENCE</small><strong>Short explanations and practice</strong></div>
            <div><small>ACCOUNT</small><strong>Demo learner profile</strong></div>
          </div>
          <div className="profile-demo-note"><Icon name="sparkle" size={16} /><span>This profile is sample data. Account creation and saved preferences are the next backend milestone.</span></div>
        </section>
        <aside className="profile-side panel"><span className="profile-side-icon"><Icon name="leaf" size={21} /></span><h3>Your learning rhythm</h3><p>Five study days in a row is a lovely start. Keep sessions manageable and take breaks when you need them.</p><div className="profile-streak"><strong>5</strong><span>day streak</span><div>✦ &nbsp; ✦ &nbsp; ✦ &nbsp; ✦ &nbsp; ✦ &nbsp; ○ &nbsp; ○</div></div></aside>
      </div>
    </div>
  );
}

function AdminContentPage() {
  const [adminToken, setAdminToken] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [subjects, setSubjects] = useState([]);
  const [resources, setResources] = useState([]);
  const [subjectId, setSubjectId] = useState('');
  const [title, setTitle] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function loadAdminContent(token = adminToken) {
    setLoading(true);
    setError('');
    try {
      const result = await getAdminContent(token);
      setSubjects(result.subjects || []);
      setResources(result.resources || []);
      setSubjectId((current) => current || String(result.subjects?.[0]?.id || ''));
      setUnlocked(true);
    } catch (loadError) {
      setUnlocked(false);
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleUnlock(event) {
    event.preventDefault();
    await loadAdminContent();
  }

  async function handleUpload(event) {
    event.preventDefault();
    const uploadForm = event.currentTarget;
    if (!subjectId) { setError('Add a subject to MySQL before uploading a lesson.'); return; }
    if (!files.length) { setError('Choose at least one document from your device.'); return; }
    const oversizedFile = files.find((item) => item.size > 12 * 1024 * 1024);
    if (oversizedFile) { setError(`${oversizedFile.name} is larger than the 12 MB per-file limit.`); return; }
    setUploading(true);
    setError('');
    setNotice('');
    const completed = [];
    const failed = [];
    for (const item of files) {
      try {
        const result = await uploadResource({ adminToken, subjectId, title: files.length === 1 ? title : '', file: item });
        completed.push(result.resource);
      } catch (uploadError) {
        failed.push(`${item.name}: ${uploadError.message}`);
      }
    }
    if (completed.length) {
      setNotice(`${completed.length} file${completed.length === 1 ? '' : 's'} indexed and saved in MySQL.`);
      setTitle('');
      setFiles([]);
      uploadForm.reset();
    }
    try { await loadAdminContent(); }
    finally {
      if (failed.length) setError(`${failed.length} file${failed.length === 1 ? '' : 's'} could not be indexed. ${failed[0]}`);
      setUploading(false);
    }
  }

  async function removeResource(resource) {
    if (!window.confirm(`Delete “${resource.title}” and its saved embeddings?`)) return;
    setError('');
    setNotice('');
    try {
      await deleteResource(adminToken, resource.id);
      setResources((current) => current.filter((item) => item.id !== resource.id));
      setNotice('Course material and embeddings removed.');
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="ADMINISTRATION" title="Learning content" description="Upload local course documents, extract their text, and index them for semantic tutor search." />
      {!unlocked ? <section className="panel admin-unlock-panel">
        <span className="admin-lock-icon"><Icon name="book" size={20} /></span>
        <h2>Admin content access</h2>
        <p>Enter the separate admin content key configured in backend/.env. Student access does not grant upload access.</p>
        <form className="admin-unlock-form" onSubmit={handleUnlock}>
          <label><span>Admin key</span><input type="password" value={adminToken} onChange={(event) => setAdminToken(event.target.value)} autoComplete="current-password" required minLength="24" placeholder="Paste your admin key" /></label>
          <button className="button button-primary" type="submit" disabled={loading || adminToken.length < 24}>{loading ? 'Checking…' : 'Open content admin'}</button>
        </form>
        {error && <p className="inline-error">{error}</p>}
      </section> : <>
        <div className="admin-content-toolbar"><span className="admin-access-badge"><i /> Admin access active</span><button className="button button-secondary" onClick={() => { setUnlocked(false); setAdminToken(''); setResources([]); }}>Lock admin content</button></div>
        {error && <p className="admin-message admin-message-error">{error}</p>}
        {notice && <p className="admin-message admin-message-success">{notice}</p>}
        <div className="admin-content-grid">
          <form className="panel admin-upload-panel" onSubmit={handleUpload}>
            <div className="panel-heading"><div><h2>Add files to RAG</h2><p>Extract lesson text and save its embedding vectors in MySQL.</p></div><span className="panel-icon"><Icon name="book" size={17} /></span></div>
            <label className="admin-field"><span>Subject</span><select value={subjectId} onChange={(event) => setSubjectId(event.target.value)} required><option value="">Choose a subject</option>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></label>
            <label className="admin-field"><span>Lesson title (optional; single-file upload)</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength="255" placeholder="Use the file name" /></label>
            <div className="admin-field"><span>Choose files from this device</span><label className="button button-secondary admin-file-picker">Browse PDF / files<input type="file" multiple accept=".pdf,.docx,.txt,.md,.markdown,.csv,.json,.html,.htm,.xml,.yaml,.yml,.log" onChange={(event) => setFiles(Array.from(event.target.files || []))} aria-label="Browse local files to add to RAG" /></label><small>PDF, DOCX, TXT, Markdown, CSV, JSON, HTML, XML, YAML, or LOG · up to 12 MB per file.</small></div>
            {!!files.length && <p className="admin-upload-note">{files.length} file{files.length === 1 ? '' : 's'} selected: {files.map((item) => item.name).join(', ')}</p>}
            <p className="admin-upload-note">Files are converted to text and split into overlapping chunks. A scanned PDF needs OCR before upload.</p>
            <button className="button button-primary" type="submit" disabled={uploading || !subjects.length}>{uploading ? `Extracting and embedding ${files.length} file${files.length === 1 ? '' : 's'}…` : 'Add selected files to RAG'}</button>
          </form>
          <section className="panel admin-resources-panel">
            <div className="panel-heading"><div><h2>Indexed materials</h2><p>These documents are searchable by the student AI Tutor.</p></div><span className="resource-total">{resources.length} files</span></div>
            {resources.length ? <div className="admin-resource-list">{resources.map((resource) => <article className="admin-resource-row" key={resource.id}>
              <span className="resource-file-icon"><Icon name="book" size={17} /></span><div className="admin-resource-copy"><strong>{resource.title}</strong><small>{resource.subject_name} · {resource.source_name || resource.resource_type}</small><span>{resource.chunk_count} embedded chunks</span></div><button className="button button-secondary admin-delete-button" onClick={() => removeResource(resource)}>Delete</button>
            </article>)}</div> : <div className="resource-empty">{loading ? 'Loading materials…' : 'No documents uploaded yet.'}</div>}
          </section>
        </div>
      </>}
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [dashboard, setDashboard] = useState(demoDashboard);
  const [quiz, setQuiz] = useState(null);
  const [quizLoading, setQuizLoading] = useState(true);
  const [lastAttempt, setLastAttempt] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [notice, setNotice] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function refreshDashboard() {
    try {
      const result = await getDashboard();
      setDashboard(result);
    } catch {
      setNotice('Showing sample dashboard data. Start the backend to save quiz progress.');
    }
  }

  useEffect(() => {
    getHealth()
      .then((health) => setBackendStatus(health.database === 'connected' ? 'connected' : 'demo'))
      .catch(() => setBackendStatus('offline'));
    refreshDashboard();
    getIntroQuiz()
      .then(setQuiz)
      .catch(() => setQuiz(null))
      .finally(() => setQuizLoading(false));
  }, []);

  async function handleQuizSubmit(answers) {
    const result = await submitIntroQuiz(answers);
    setLastAttempt(result);
    await refreshDashboard();
  }

  const pageTitle = navigation.find((item) => item.id === activePage)?.label || 'Dashboard';

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <main className="main-shell">
        <Topbar activePage={activePage} backendStatus={backendStatus} onMenu={() => setMobileMenuOpen(true)} />
        <div className="main-content">
          {notice && <div className="notice-banner"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss message"><Icon name="close" size={16} /></button></div>}
          {activePage === 'dashboard' && <DashboardPage data={dashboard} onNavigate={setActivePage} />}
          {activePage === 'tutor' && <TutorPage data={dashboard} />}
          {activePage === 'quiz' && <QuizPage quiz={quiz} loading={quizLoading} lastAttempt={lastAttempt} onSubmit={handleQuizSubmit} onRetake={() => setLastAttempt(null)} />}
          {activePage === 'flashcards' && <FlashcardsPage />}
          {activePage === 'progress' && <ProgressPage data={dashboard} />}
          {activePage === 'profile' && <ProfilePage />}
          {activePage === 'content' && <AdminContentPage />}
          <footer className="app-footer"><span>Learnwise <i>·</i> a student project prototype</span><span>Made for curious minds <Icon name="sparkle" size={13} /></span><span className="sr-only">Current page: {pageTitle}</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
