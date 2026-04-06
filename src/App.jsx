import { useEffect, useMemo, useState } from 'react';
import Hero from './components/Hero';
import EventCard from './components/EventCard';
import PricingCard from './components/PricingCard';
import RegistrationSection from './components/RegistrationSection';
import HostPanel from './components/HostPanel';

const initialEvents = [
  {
    id: 1,
    title: 'HACK NEXUS – MIT',
    city: 'Chennai',
    date: 'March 15–16, 2026',
    status: 'Open',
    statusClass: 'open'
  },
  {
    id: 2,
    title: 'HACK NEXUS – NIT',
    city: 'Trichy',
    date: 'April 5–6, 2026',
    status: 'Open',
    statusClass: 'open'
  },
  {
    id: 3,
    title: 'HACK NEXUS – VIT',
    city: 'Vellore',
    date: 'May 10–11, 2026',
    status: 'Upcoming',
    statusClass: 'soon'
  }
];

const pricing = [
  { id: 1, title: 'Student', price: '₹499 / team' },
  { id: 2, title: 'Professional', price: '₹999 / team' },
  { id: 3, title: 'Early Bird', price: '₹299 / team' }
];

const eventDate = new Date('March 15, 2026 09:00:00').getTime();

function getTimeLeft() {
  const diff = eventDate - Date.now();
  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

function App() {
  const [form, setForm] = useState({
    college: '',
    teamName: '',
    leader: '',
    email: '',
    members: '',
    memberNames: ''
  });
  const [teams, setTeams] = useState(0);
  const [participants, setParticipants] = useState(0);
  const [successMessage, setSuccessMessage] = useState('');
  const [hostPassword, setHostPassword] = useState('');
  const [hostUnlocked, setHostUnlocked] = useState(false);
  const [events, setEvents] = useState(initialEvents);
  const [newEvent, setNewEvent] = useState({
    name: '',
    college: '',
    location: '',
    date: '',
    description: ''
  });
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll('.reveal').forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight - 120) {
          element.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filledFields = useMemo(
    () => Object.values(form).filter((value) => value.trim().length > 0).length,
    [form]
  );

  const progress = Math.round((filledFields / Object.keys(form).length) * 100);

  const previewText = useMemo(
    () => (
      <div className="preview">
        <p><strong>College:</strong> {form.college || '-'}</p>
        <p><strong>Team:</strong> {form.teamName || '-'}</p>
        <p><strong>Leader:</strong> {form.leader || '-'}</p>
        <p><strong>Members:</strong> {form.memberNames || '-'}</p>
      </div>
    ),
    [form]
  );

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleRegisterSubmit = (event) => {
    event.preventDefault();
    const membersCount = Number(form.members) || 1;

    setTeams((current) => current + 1);
    setParticipants((current) => current + membersCount);
    setSuccessMessage(`${form.teamName || 'Team'} registered successfully 🚀`);
    setForm({
      college: '',
      teamName: '',
      leader: '',
      email: '',
      members: '',
      memberNames: ''
    });
  };

  const handlePasswordCheck = () => {
    if (hostPassword === '2007') {
      setHostUnlocked(true);
      setHostPassword('');
      return;
    }
    alert('Wrong Password ❌');
  };

  const handleNewEventChange = (event) => {
    const { name, value } = event.target;
    setNewEvent((current) => ({ ...current, [name]: value }));
  };

  const handleCreateEvent = (event) => {
    event.preventDefault();
    const createdEvent = {
      id: events.length + 1,
      title: newEvent.name,
      city: newEvent.college,
      date: newEvent.date,
      status: 'Upcoming',
      statusClass: 'soon'
    };
    setEvents((current) => [...current, createdEvent]);
    setNewEvent({
      name: '',
      college: '',
      location: '',
      date: '',
      description: ''
    });
    alert('Event created successfully ✅');
  };

  return (
    <div className="App">
      <Hero timeLeft={timeLeft} />

      <nav>
        <div className="nav-inner">
          <a href="#events">Events</a>
          <a href="#fees">Fees</a>
          <a href="#register">Register</a>
          <a href="#create-event">Host</a>
        </div>
      </nav>

      <section id="events" className="reveal section-block">
        <div className="card">
          <div className="section-header">
            <span className="eyebrow">Live lineup</span>
            <h2>Upcoming hackathon experiences</h2>
          </div>

          <div className="dashboard cards-row">
            <div className="stat-card">
              <span>Registered teams</span>
              <strong>{teams}</strong>
            </div>
            <div className="stat-card">
              <span>Participants</span>
              <strong>{participants}</strong>
            </div>
          </div>

          <div className="event-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      <section id="fees" className="reveal section-block">
        <div className="card">
          <div className="section-header">
            <span className="eyebrow">Pricing</span>
            <h2>Flexible registration tiers</h2>
          </div>
          <div className="price-grid">
            {pricing.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <RegistrationSection
        form={form}
        onFormChange={handleFormChange}
        onSubmit={handleRegisterSubmit}
        progress={progress}
        previewText={previewText}
        successMessage={successMessage}
        onCloseSuccess={() => setSuccessMessage('')}
      />

      <HostPanel
        hostUnlocked={hostUnlocked}
        hostPassword={hostPassword}
        onPasswordChange={(event) => setHostPassword(event.target.value)}
        onPasswordCheck={handlePasswordCheck}
        newEvent={newEvent}
        onNewEventChange={handleNewEventChange}
        onCreateEvent={handleCreateEvent}
      />

      <footer>
        <p>© 2026 HACK NEXUS | Multi-College Hackathon Network</p>
      </footer>
    </div>
  );
}

export default App;
