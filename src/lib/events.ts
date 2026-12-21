import monikaLeitnerImage from '@/assets/team/Monika-Leitner.webp';
import janMendlingImage from '@/assets/team/Mendling.webp';

export interface EventData {
  id: string;
  title: string;
  description: {
    de: string;
    en: string;
  };
  date: Date;
  endDate?: Date;
  location: {
    type: 'online' | 'onsite' | 'hybrid';
    address?: string;
    platform?: string;
  };
  registration: {
    required: boolean;
    url?: string;
    deadline?: Date;
    capacity?: number;
    spotsLeft?: number;
  };
  type: 'webinar' | 'conference' | 'workshop' | 'announcement' | 'exhibition';
  featured?: boolean;
  logo?: string;
  image?: string;
  /** Speaker shown as a small portrait on the event card. */
  speaker?: {
    name: string;
    image: string;
    role: {
      de: string;
      en: string;
    };
  };
  cta?: {
    text: string;
    url: string;
    type: 'register' | 'learn-more' | 'view-details';
  };
}

// Mock events data - replace with your actual data source
export const eventData: EventData[] = [
  {
    id: '1',
    title: 'Workflow Analytica Berlin',
    description: {
      de: 'Die WorkflowAnalytica ist eine führende Konferenz für Business Process Management (BPM) im deutschsprachigen Raum. Auf der Veranstaltung im Colosseum Berlin treffen sich Expert:innen aus Deutschland, Österreich und der Schweiz, um aktuelle BPM-Trends, Methoden und Tools zu diskutieren mit Vorträgen, interaktiven Sessions und umfangreichen Networking-Gelegenheiten.',
      en: 'WorkflowAnalytica is one of the leading Business Process Management (BPM) conferences in the DACH region. The event in Berlin brings together experts from Germany, Austria, and Switzerland to discuss current BPM trends, automation strategies, data-driven process analysis, and innovative workflow solutions supported by keynote sessions, interactive workshops, and networking opportunities.'
    },
    date: new Date('2025-05-07'),
    endDate: new Date('2025-05-08'),
    location: {
      type: 'onsite',
      address: 'Colosseum, Berlin, Germany',
    },
    registration: {
      required: false,
    },
    type: 'conference',
    featured: false,
  },
  {
    id: '2',
    title: 'Wie GenAI und Process Intelligence das Prozessmanagement revolutionieren',
    description: {
      de: 'In diesem Expertenforum geht es darum, wie generative KI (GenAI) und moderne Process-Intelligence-Ansätze das Prozessmanagement verändern können. Themen sind unter anderem: Automatisierung, datengetriebene Prozessanalyse und neue Wege der Prozessoptimierung.',
      en: 'This expert forum explores how Generative AI and Process Intelligence are reshaping modern process management. Key topics include AI-enabled automation, advanced process analytics, and new ways to improve efficiency and decision-making in organizations.'
    },
    date: new Date('2025-09-26'),
    location: {
      type: 'onsite',
      address: 'Berlin, Germany',
    },
    registration: {
      required: true,
    },
    type: 'conference'
  },
  {
    id: '3',
    title: 'Österreich als KI-Standort – Innovationsbooster für Unternehmen?',
    description: {
      de: 'Diese Veranstaltung behandelt Österreichs Potenzial als Standort für Künstliche Intelligenz. Es wird diskutiert, wie Unternehmen durch den Einsatz von KI ihre Innovationskraft stärken und neue Wettbewerbsvorteile gewinnen können.',
      en: 'This event focuses on Austria\'s potential as a competitive AI hub and examines how companies can leverage artificial intelligence to drive innovation. Experts discuss opportunities, regulatory considerations, and strategies for integrating AI into business operations.'
    },
    date: new Date('2025-10-22'),
    location: {
      type: 'onsite',
      address: 'Vienna, Austria',
    },
    registration: {
      required: false
    },
    type: 'conference',
    featured: true
  },
  {
    id: '4',
    title: 'Born Global Launchpad Event Vienna',
    description: {
      de: 'Das Born Global Launchpad Event richtet sich an Start-ups und junge Unternehmen mit globalen Ambitionen. Ziel ist es, Gründer:innen zu unterstützen, internationale Märkte zu erschließen mit Know-how, Vernetzung und Impulsen für internationales Wachstum.',
      en: 'The Born Global Launchpad aims to support globally oriented start-ups and scale-ups. The event offers insights on international market expansion, go-to-market strategies, and global networking opportunities, helping young companies accelerate their international growth.'
    },
    date: new Date('2025-10-28'),
    location: {
      type: 'onsite',
      address: 'Vienna, Austria'
    },
    registration: {
      required: true,
      url: '/contact'
    },
    type: 'conference'
  },
  {
    id: '5',
    title: 'PZM Summit',
    description: {
      de: 'Der PZM Summit bringt Expert:innen und Interessierte aus den Bereichen Prozessmanagement, Digitalisierung und Automatisierung zusammen. Thematisch werden aktuelle Trends, Best Practices und Herausforderungen im professionellen Prozessmanagement diskutiert.',
      en: 'The PZM Summit brings together professionals from process management, digitalization, and automation. The program typically includes discussions on future BPM trends, best practices, implementation challenges, and innovative approaches to managing business processes.'
    },
    date: new Date('2025-11-19'),
    endDate: new Date('2025-11-20'),
    location: {
      type: 'onsite',
      address: 'Vienna, Austria'
    },
    registration: {
      required: false
    },
    type: 'conference'
  },
  {
    id: '6',
    title: 'SPS Smart Production Solution Nürnberg',
    description: {
      de: 'Die SPS ist eine der weltweit führenden Fachmessen für smarte und digitale Automatisierung. Bei der Ausgabe 2025 treffen sich Entscheider:innen, Entwickler:innen und Visionäre der Automatisierungsbranche, um neue Technologien für industrielle Produktion von Sensorik bis KI-gestützter Fertigung zu präsentieren und über die Zukunft der Automatisierung zu diskutieren. Rund 1.150 Aussteller aus aller Welt werden erwartet.',
      en: 'SPS is one of the world\'s premier trade fairs for smart and digital automation. The 2025 edition showcases the full spectrum of modern industrial production technologies, from sensors and control systems to AI-powered manufacturing solutions. It\'s a key meeting point for industry leaders, engineers, and innovators shaping the future of production.'
    },
    date: new Date('2025-11-25'),
    endDate: new Date('2025-11-27'),
    location: {
      type: 'onsite',
      address: 'Nuremberg, Germany'
    },
    registration: {
      required: false
    },
    type: 'exhibition'
  },
  {
    id: '7',
    title: 'Deep Tech Night',
    description: {
      de: 'Die Deep Tech Night ist ein Satellite Event des AsiaBerlin Summit und richtet sich an Deep-Tech-Startups, Investor:innen und Tech-Interessierte. Themenbereiche sind KI, Photonik, Netzwerke, Deep-Tech-Innovation mit Pitches, Networking und Einblicken in zukunftsweisende Technologien.',
      en: 'Deep Tech Night is part of the AsiaBerlin Summit ecosystem and brings together deep-tech startups, investors, and technology enthusiasts. The event highlights innovations in areas such as AI, photonics, robotics, and deep-tech ecosystems, offering pitches, demos, and networking with international stakeholders.'
    },
    date: new Date('2025-11-27'),
    location: {
      type: 'onsite',
      address: 'Berlin, Germany',
    },
    registration: {
      required: false
    },
    type: 'conference'
  },
  {
    id: '8',
    title: 'i2B Pitch Competition',
    description: {
      de: 'Beim i2b Event (organisiert von i2b – ideas to business) werden Businesspläne ausgewertet und ausgezeichnet. Der Wettbewerb richtet sich an Gründer:innen und Start-ups — mit Chancen auf Preise, Feedback und wertvolle Kontakte.',
      en: 'Part of the "ideas to business" (i2b) initiative, this event features Austria\'s major business plan competition. Start-ups and founders present their projects, receive expert feedback, and compete for awards while connecting with investors, partners, and the broader entrepreneurial community.'
    },
    date: new Date('2025-11-17'),
    location: {
      type: 'onsite',
      address: 'WKO, Vienna, Austria',
    },
    registration: {
      required: false
    },
    type: 'conference'
  },
  {
    id: '9',
    title: 'i2B Pitch Competition - Award Ceremony',
    description: {
      de: 'Beim i2b Event (organisiert von i2b – ideas to business) werden Businesspläne ausgewertet und ausgezeichnet. Der Wettbewerb richtet sich an Gründer:innen und Start-ups — mit Chancen auf Preise, Feedback und wertvolle Kontakte. Die Prämierungsgala markiert den Abschluss des Wettbewerbs und bietet den Teilnehmer:innen eine Bühne für ihre Ideen.',
      en: 'Part of the "ideas to business" (i2b) initiative, this event marks the final award ceremony of Austria\'s major business plan competition. Start-ups and founders present their projects, receive expert feedback, and compete for awards while connecting with investors, partners, and the broader entrepreneurial community.'
    },
    date: new Date('2025-12-04'),
    location: {
      type: 'onsite',
      address: 'WKO, Vienna, Austria',
    },
    registration: {
      required: false
    },
    type: 'conference'
  },
  {
    id: '10',
    title: 'Aptean Live Austria 2026',
    description: {
      de: 'In dieser Präsentation zeigen wir, was autonome Frontier Agents im Prozessmanagement sind: KI-Agenten, die Prozessdaten und Regeln selbstständig interpretieren, Hypothesen bilden und konkrete Optimierungsmaßnahmen ableiten. Wir erläutern den Nutzen solcher Agenten – von schnellerer Potenzialerkennung über bessere Priorisierung bis hin zu kontinuierlichem Monitoring und messbaren Effizienzgewinnen. Anhand eines konkreten RS2-Prozesses demonstrieren wir, wie ein Agent Engpässe, Medienbrüche und wiederkehrende Fehlerquellen identifiziert und daraus umsetzbare Verbesserungsvorschläge generiert. Dabei wird deutlich, wie aus reiner Transparenz echte Handlungsfähigkeit entsteht – inklusive klarer „Next Best Actions“.',
      en: 'In this presentation, we show what autonomous Frontier Agents are in process management: AI agents that independently interpret process data and rules, form hypotheses, and derive concrete optimization measures. We explain the value of such agents—from faster identification of improvement potential and better prioritization to continuous monitoring and measurable efficiency gains. Using a concrete RS2 process as an example, we demonstrate how an agent identifies bottlenecks, media breaks, and recurring sources of errors, and translates them into actionable improvement recommendations.This makes it clear how transparency evolves into real operational impact—complete with clearly defined “Next Best Actions.”'
    },
    date: new Date('2026-06-30'),
    endDate: new Date('2026-07-01'),
    location: {
      type: 'onsite',
      address: 'Kongresszentrum Salzburg, Salzburg, Austria',
    },
    registration: {
      required: false
    },
    type: 'conference'
  },
  {
    id: '10',
    title: 'ICPM Industry Days 2026',
    description: {
      de: 'Die zwei Tage sind bereits mit einer interaktiven und inspirierenden Agenda gefüllt – voller praxisnaher Einblicke, Innovationen und Erfolgsgeschichten. Lassen Sie uns gemeinsam die wachsende Bedeutung unseres Fachbereichs feiern. Gleichzeitig soll diese Veranstaltung daran erinnern, dass die Gründe, aus denen Unternehmen Process Intelligence einsetzen, vielfältig sind und maßgeschneiderte Lösungen sowie individuelle Ansätze erfordern.',
      en: 'The two days are already primed with an interactive and inspiring agenda, packed with practical insights, innovation, and success stories. Let\'s celebrate the growing importance of our field. At the same time let this event be a reminder that the reasons for which organizations utilize process intelligence are varied and require tailored solutions and approaches.'
    },
    date: new Date('2026-03-10'),
    endDate: new Date('2026-03-11'),
    location: {
      type: 'onsite',
      address: 'Karlsruhe, Germany',
    },
    registration: {
      required: true,
      url: 'https://pretix.eu/PI360/icpm-2026/'
    },
    type: 'conference'
  },
  {
    id: '11',
    title: 'WorkflowAnalytica 2026',
    description: {
      de: 'Erlebe zwei Tage voller inspirierender Vorträge, spannender Diskussionen und exklusiver Netzwerk-Möglichkeiten. Auf der Agenda stehen praxisnahe Vorträge, interaktive Arbeitsgruppen und zahlreiche Gelegenheiten zum Austausch. Triff die führenden Köpfe der Branche und entdecke die neuesten Trends und Technologien rund um Prozessmanagement und Automatisierung.',
      en: 'Experience two days full of inspiring talks, engaging discussions, and exclusive networking opportunities. The agenda features practical presentations, interactive workshops, and plenty of opportunities for exchange. Meet leading minds in the industry and discover the latest trends and technologies in process management and automation.'
    },
    date: new Date('2026-05-07'),
    endDate: new Date('2026-05-08'),
    location: {
      type: 'onsite',
      address: 'Colosseum, Berlin, Germany',
    },
    registration: {
      required: true,
      url: 'https://app1.edoobox.com/impulse/Konferenzen/WorkflowAnalytica/Kongress.ed.619c62a49e66_12628759891.WorkflowAnalytica%202026%20Teilnehmerticket/?edref=impulse&edcode=saYTq7D7SJEWNdE'
    },
    type: 'conference'
  },
  {
    id: '12',
    title: 'ViennaUP',
    description: {
      de: 'ViennaUP ist ein dynamisches und dezentral organisiertes Festival, das eine Vielzahl von Veranstaltungen und Aktivitäten bietet, die auf unterschiedliche Interessen und Vorlieben zugeschnitten sind.',
      en: 'ViennaUP is a dynamic and decentralised festival offering a variety of events and acitivites tailored to diverse interests and preferences.'
    },
    date: new Date('2026-05-18'),
    endDate: new Date('2026-05-22'),
    location: {
      type: 'onsite',
      address: 'Vienna, Austria',
    },
    registration: {
      required: true,
      url: 'https://viennaup.com/programme/'
    },
    type: 'conference'
  },
  {
    id: '13',
    title: 'Hype oder echter Mehrwert für Prozesse? Agentic AI im Prozessmanagement erfolgreich einsetzen',
    description: {
      de: 'Agentic AI eröffnet im Prozessmanagement neue Möglichkeiten, indem sie Prozessschritte automatisiert, kontextbasiert interpretiert und gezielt Handlungsvorschläge ableitet. Unsere Veranstaltung beleuchtet, wo in Prozessen deterministisch gesteuert werden muss und wo Unschärfen von Sprachmodellen sogar hilfreich sind. Dafür betrachten wir verschiedene Szenarien, in denen KI-Agenten Prozesse prüfen, verbessern und beschleunigen können. Die Vortragenden beschäftigen sich mit Prozessen und KI in Unternehmen und Universitäten, und bringen aktuelle Einblicke in die Diskussion ein. Mehr dazu im [Beitrag des Weizenbaum-Instituts zu Agentic AI im Prozessmanagement](https://www.weizenbaum-institut.de/news/detail/hype-oder-echter-mehrwert-fuer-prozesse-agentic-ai-im-prozessmanagement-erfolgreich-einsetzen/).',
      en: 'Agentic AI opens up new possibilities in process management by automating process steps, interpreting context, and deriving targeted recommendations for action. Our session explores where processes need to be controlled deterministically and where the ambiguity of language models can actually be beneficial. To illustrate this, we examine various scenarios in which AI agents can analyze, improve, and accelerate processes. The speakers work at the intersection of processes and AI in both industry and academia, bringing current insights into the discussion. More in the [Weizenbaum Institute\'s article on agentic AI in process management](https://www.weizenbaum-institut.de/news/detail/hype-oder-echter-mehrwert-fuer-prozesse-agentic-ai-im-prozessmanagement-erfolgreich-einsetzen/).'
    },
    date: new Date('2026-04-29'),
    location: {
      type: 'onsite',
      address: 'Weizenbaum Institut, Berlin, Germany',
    },
    registration: {
      required: false,
    },
    type: 'conference',
    featured: true,
  },
  {
    id: '14',
    title: 'Agentic AI & Process Intelligence: Maximising ROI Through Smarter Process Management',
    description: {
      de: 'Dieser exklusive Workshop bringt führende Vertreter:innen aus Wirtschaft und Wissenschaft zusammen, um zu erkunden, wie Agentic AI und Process Intelligence (PI) operative Exzellenz neu gestalten – und Unternehmen dabei unterstützen, Arbeit nicht nur zu automatisieren, sondern kontinuierlich zu optimieren und zu verbessern.',
      en: 'This exclusive workshop brings together industry and academic leaders to explore how Agentic AI and Process Intelligence (PI) are reshaping operational excellence — enabling organisations not only to automate work, but to continuously optimise and improve it.'
    },
    date: new Date('2026-09-16'),
    location: {
      type: 'onsite',
      address: 'University of Westminster – Cavendish Campus, 115 New Cavendish Street, London, W1W 6UW',
    },
    registration: {
      required: true,
      url: 'https://2dvm7d.share-eu1.hsforms.com/2ISxV0Xh5SlmsBI-C4l0rkw'
    },
    type: 'workshop',
    cta: {
      text: 'Register',
      url: 'https://2dvm7d.share-eu1.hsforms.com/2ISxV0Xh5SlmsBI-C4l0rkw',
      type: 'register'
    }
  },
  {
    id: '15',
    title: '24. PzM Summit',
    description: {
      de: 'Der 24. PzM Summit findet am 19. & 20. November in der Orangerie Schönbrunn statt. Zahlreiche hochkarätige Vortragende aus Wirtschaft und Wissenschaft teilten ihr Prozessmanagement Knowhow in Vorträgen, Seminaren und Diskussionen. Über 400 Personen aus Prozess-, Projekt-, Risiko- und Qualitätsmanagement nehmen teil.',
      en: 'The 24th PzM Summit takes place on November 19–20 at the Orangerie Schönbrunn in Vienna. Numerous high-profile speakers from business and academia share their process management expertise through talks, seminars, and discussions. Over 400 participants from process, project, risk, and quality management will attend.'
    },
    date: new Date('2026-11-19'),
    endDate: new Date('2026-11-20'),
    location: {
      type: 'onsite',
      address: 'Orangerie Schönbrunn, Vienna, Austria',
    },
    registration: {
      required: false,
      url: 'https://www.prozesse.at/summit/'
    },
    type: 'conference',
    cta: {
      text: 'Learn more',
      url: 'https://www.prozesse.at/summit/',
      type: 'learn-more'
    }
  },
  {
    id: '16',
    title: 'Jenseits des Hypes: Agentic AI im Prozessmanagement erfolgreich einsetzen',
    description: {
      de: 'Agentic AI eröffnet im Prozessmanagement neue Möglichkeiten, indem sie Prozessschritte automatisiert, kontextbasiert interpretiert und gezielt Handlungsvorschläge ableitet. Unsere Veranstaltung beleuchtet, wo in Prozessen deterministisch gesteuert werden muss und wo Unschärfen von Sprachmodellen sogar hilfreich sind. Dazu betrachten wir verschiedene Szenarien, in denen KI-Agenten Prozesse prüfen, verbessern und beschleunigen können. Die Vortragenden beschäftigen sich mit Prozessen und KI in Unternehmen und Universitäten, und bringen aktuelle Einblicke in die Diskussion ein. Die Veranstaltung findet in Kooperation mit Noreja und BOC Group statt.',
      en: 'Agentic AI opens up new possibilities in process management by automating process steps, interpreting them in context, and deriving targeted recommendations for action. Our event explores where processes must be controlled deterministically and where the ambiguity of language models can even be helpful. To this end, we examine various scenarios in which AI agents can review, improve, and accelerate processes. The speakers work at the intersection of processes and AI in companies and universities, bringing current insights to the discussion. This event takes place in cooperation with Noreja and BOC Group.'
    },
    date: new Date('2026-09-09'),
    location: {
      type: 'onsite',
      address: 'WU Executive Academy, Vienna, Austria',
    },
    registration: {
      required: true,
      url: 'https://share-eu1.hsforms.com/2xgsOndOqQMuM2wE4pDAeeA2dvm7d'
    },
    type: 'conference',
    cta: {
      text: 'Register',
      url: 'https://share-eu1.hsforms.com/2xgsOndOqQMuM2wE4pDAeeA2dvm7d',
      type: 'register'
    }
  },
  {
    id: '17',
    title: 'WorkflowAnalytica 2027',
    description: {
      de: 'Die WorkflowAnalytica ist die zentrale Veranstaltung für Business Process Management in der DACH-Region. In 2027 wollen wir die führenden BPM-Experten aus Deutschland, Österreich und der Schweiz im Colosseum in Berlin wieder zusammenbringen. Erlebe zwei Tage voller inspirierender Vorträge, spannender Diskussionen und exklusiver Netzwerk-Möglichkeiten. Auf der Agenda stehen praxisnahe Vorträge, interaktive Arbeitsgruppen und zahlreiche Gelegenheiten zum Austausch. Triff die führenden Köpfe der Branche und entdecke die neuesten Trends und Technologien rund um Prozessmanagement und Automatisierung.',
      en: 'WorkflowAnalytica is the leading Business Process Management (BPM) event in the DACH region. In 2027, we want to bring together leading BPM experts from Germany, Austria, and Switzerland once again at the Colosseum in Berlin. Experience two days full of inspiring talks, engaging discussions, and exclusive networking opportunities. The agenda features practical presentations, interactive workshops, and plenty of opportunities for exchange. Meet leading minds in the industry and discover the latest trends and technologies in process management and automation.'
    },
    date: new Date('2027-04-29'),
    endDate: new Date('2027-04-30'),
    location: {
      type: 'onsite',
      address: 'Colosseum, Berlin, Germany',
    },
    registration: {
      required: false,
      url: 'https://www.workflow-analytica.eu/'
    },
    type: 'conference',
    cta: {
      text: 'Learn more',
      url: 'https://www.workflow-analytica.eu/',
      type: 'learn-more'
    }
  },
  {
    id: '18',
    title: 'WorkflowAnalytica 2028',
    description: {
      de: 'Die WorkflowAnalytica ist die zentrale Veranstaltung für Business Process Management in der DACH-Region. In 2028 wollen wir die führenden BPM-Experten aus Deutschland, Österreich und der Schweiz im Colosseum in Berlin wieder zusammenbringen. Erlebe zwei Tage voller inspirierender Vorträge, spannender Diskussionen und exklusiver Netzwerk-Möglichkeiten. Auf der Agenda stehen praxisnahe Vorträge, interaktive Arbeitsgruppen und zahlreiche Gelegenheiten zum Austausch. Triff die führenden Köpfe der Branche und entdecke die neuesten Trends und Technologien rund um Prozessmanagement und Automatisierung.',
      en: 'WorkflowAnalytica is the leading Business Process Management (BPM) event in the DACH region. In 2028, we want to bring together leading BPM experts from Germany, Austria, and Switzerland once again at the Colosseum in Berlin. Experience two days full of inspiring talks, engaging discussions, and exclusive networking opportunities. The agenda features practical presentations, interactive workshops, and plenty of opportunities for exchange. Meet leading minds in the industry and discover the latest trends and technologies in process management and automation.'
    },
    date: new Date('2028-04-01'),
    location: {
      type: 'onsite',
      address: 'Colosseum, Berlin, Germany',
    },
    registration: {
      required: false,
      url: 'https://www.workflow-analytica.eu/'
    },
    type: 'conference',
    cta: {
      text: 'Learn more',
      url: 'https://www.workflow-analytica.eu/',
      type: 'learn-more'
    }
  },
  {
    id: '19',
    title: 'WorkflowAnalytica 2029',
    description: {
      de: 'Die WorkflowAnalytica ist die zentrale Veranstaltung für Business Process Management in der DACH-Region. In 2029 wollen wir die führenden BPM-Experten aus Deutschland, Österreich und der Schweiz im Colosseum in Berlin wieder zusammenbringen. Erlebe zwei Tage voller inspirierender Vorträge, spannender Diskussionen und exklusiver Netzwerk-Möglichkeiten. Auf der Agenda stehen praxisnahe Vorträge, interaktive Arbeitsgruppen und zahlreiche Gelegenheiten zum Austausch. Triff die führenden Köpfe der Branche und entdecke die neuesten Trends und Technologien rund um Prozessmanagement und Automatisierung.',
      en: 'WorkflowAnalytica is the leading Business Process Management (BPM) event in the DACH region. In 2029, we want to bring together leading BPM experts from Germany, Austria, and Switzerland once again at the Colosseum in Berlin. Experience two days full of inspiring talks, engaging discussions, and exclusive networking opportunities. The agenda features practical presentations, interactive workshops, and plenty of opportunities for exchange. Meet leading minds in the industry and discover the latest trends and technologies in process management and automation.'
    },
    date: new Date('2029-04-01'),
    location: {
      type: 'onsite',
      address: 'Colosseum, Berlin, Germany',
    },
    registration: {
      required: false,
      url: 'https://www.workflow-analytica.eu/'
    },
    type: 'conference',
    cta: {
      text: 'Learn more',
      url: 'https://www.workflow-analytica.eu/',
      type: 'learn-more'
    }
  },
  {
    id: '20',
    title: 'ICPM 2027 (International Conference on Process Mining)',
    description: {
      de: 'Die ICPM ist die weltweit führende Veranstaltung im Bereich Process Mining – ein einzigartiger Treffpunkt für Anbieter, Berater, Kund:innen, Anwender:innen und Forscher:innen, um sich zu vernetzen, Wissen auszutauschen und die Zukunft des Fachbereichs mitzugestalten. Aufbauend auf ihrem renommierten Erbe bietet die ICPM 2027 ein vielseitiges Programm aus aktueller Forschung und Innovationen aus der Praxis, ergänzt durch herausragende Möglichkeiten für Sponsoring, Networking und Ausstellungen.',
      en: 'ICPM stands as the flagship global event in process mining — a unique meeting point for vendors, consultants, customers, end-users, and researchers to connect, share insights, and shape the future of the field. Building on its prestigious legacy, ICPM 2027 will deliver a vibrant program blending cutting-edge research and industry innovation, enriched by exceptional opportunities for sponsorship, networking, and exhibition.'
    },
    date: new Date('2027-02-08'),
    endDate: new Date('2027-02-12'),
    location: {
      type: 'onsite',
      address: 'University of Calabria (UNICAL), Rende, Italy',
    },
    registration: {
      required: false,
      url: 'https://icpmconference.org/2027/'
    },
    type: 'conference',
    cta: {
      text: 'Learn more',
      url: 'https://icpmconference.org/2027/',
      type: 'learn-more'
    }
  },
  {
    id: '21',
    title: 'All about Process Management',
    description: {
      de: '„All about Process Management“ verfolgt einen ganzheitlichen Ansatz im Prozessmanagement und möchte eine Community fördern, die einen offenen und praxisnahen Austausch über Branchengrenzen hinweg ermöglicht. Die Veranstaltung richtet sich an ein breites Fachpublikum: Ob Entwickler:innen oder Geschäftsführer:innen – die Konferenz bringt Expert:innen aus Bereichen wie Finanzwesen, Automotive und öffentlicher Verwaltung zusammen. Von der Identifikation über die Dokumentation und Optimierung von Prozessen bis hin zum Change Management sowie der Digitalisierung und Automatisierung von Prozessen deckt die Konferenz in verschiedenen Formaten alle relevanten Themen ab.',
      en: '"All about Process Management" takes a holistic approach to process management and aims to foster a community that promotes open and practical exchange across industries. The event is aimed at a broad professional audience. Whether developers or managing directors, the conference brings together professionals from sectors such as finance, automotive, and public administration. From identifying processes to documenting and optimizing them, all the way to change management as well as the digitalization and automation of processes — the conference covers all relevant topics through various formats.'
    },
    date: new Date('2026-09-30'),
    endDate: new Date('2026-10-01'),
    location: {
      type: 'onsite',
      address: 'Messe Stuttgart, Stuttgart, Germany',
    },
    registration: {
      required: false,
      url: 'https://www.messe-stuttgart.de/all-about-process-management/'
    },
    type: 'conference',
    cta: {
      text: 'Learn more',
      url: 'https://www.messe-stuttgart.de/all-about-process-management/',
      type: 'learn-more'
    }
  },
  {
    id: '22',
    title: 'Neue Technologien für das Prozessmanagement',
    description: {
      de: 'Ein Nachmittag am Weizenbaum-Institut rund um intelligente Automatisierung: Welche Technologien und Methoden machen Prozessautomatisierung effizient und nachhaltig? Noreja richtet die Veranstaltung gemeinsam mit unserem Partner [envite consulting](https://envite.de/) und Vialutions consult aus. Auf dem Programm stehen Vorträge zu KI-Agenten in der Softwareentwicklung, Quantencomputing in der Prozessoptimierung, Vektordatenbanken für Retrieval-Augmented Generation, Knowledge Graphs (Neo4j) und nachhaltigen Systemen in der Industrie 4.0. Prof. Dr. Jan Mendling spricht über „Next Level Process Intelligence mit Process Mining“. 13:00–18:30 Uhr, ab 17:15 Uhr Networking mit Snacks. Die Teilnahme ist kostenfrei. Alle Details im [Programm beim Weizenbaum-Institut](https://www.weizenbaum-institut.de/veranstaltungen/detailseite/neue-technologien-fuer-das-prozessmanagement/).',
      en: 'An afternoon at the Weizenbaum Institute on intelligent automation: which technologies and methods make process automation efficient and sustainable? Noreja hosts the event together with our partner [envite consulting](https://envite.de/) and Vialutions consult. The program covers AI agents in software development, quantum computing for process optimization, vector databases for retrieval-augmented generation, knowledge graphs (Neo4j), and sustainable systems in Industry 4.0. Prof. Dr. Jan Mendling speaks on "Next Level Process Intelligence with Process Mining". 1:00–6:30 pm, networking with snacks from 5:15 pm. Attendance is free; the talks are in German. See the [full program at the Weizenbaum Institute](https://www.weizenbaum-institut.de/veranstaltungen/detailseite/neue-technologien-fuer-das-prozessmanagement/).'
    },
    date: new Date('2026-11-12'),
    location: {
      type: 'onsite',
      address: 'Weizenbaum-Institut, Hardenbergstr. 32, 10623 Berlin, Germany',
    },
    registration: {
      required: true,
      url: 'https://www.eventbrite.de/e/neue-technologien-fur-das-prozessmanagement-tickets-2000009607575'
    },
    type: 'conference',
    featured: true,
    cta: {
      text: 'Register',
      url: 'https://www.eventbrite.de/e/neue-technologien-fur-das-prozessmanagement-tickets-2000009607575',
      type: 'register'
    }
  },
  {
    id: '23',
    title: 'wvib-Seminar: Liquiditätsmanagement und Restrukturierung mit KI',
    description: {
      de: 'Ganztägiges Seminar am [wvib-Campus Freiburg](https://wvib.de/anfahrt) zu Liquiditätsmanagement und Restrukturierung mit KI. Noreja ist mit dem Vortrag „Klassisches Process Mining zeigt Korrelationen (Was?), Generative Process Intelligence zeigt Kausalität (Warum?)“ dabei. 9:00–17:00 Uhr, Merzhauser Straße 118, 79100 Freiburg im Breisgau (Navigationsadresse: Oltmannsstr. 26). Anmeldung über die [Seminarseite des wvib](https://wvib.de/events/26-1785?hsLang=de).',
      en: 'Full-day seminar at the [wvib Campus Freiburg](https://wvib.de/anfahrt) on liquidity management and restructuring with AI. Noreja contributes the talk "Classic process mining shows correlations (what?), generative process intelligence shows causality (why?)". 9:00 am–5:00 pm, Merzhauser Straße 118, 79100 Freiburg im Breisgau (for navigation: Oltmannsstr. 26). The seminar is held in German. Register on the [wvib seminar page](https://wvib.de/events/26-1785?hsLang=de).'
    },
    date: new Date('2026-11-30'),
    location: {
      type: 'onsite',
      address: 'wvib-Campus, Merzhauser Straße 118, 79100 Freiburg im Breisgau, Germany',
    },
    registration: {
      required: true,
      url: 'https://wvib.de/events/26-1785?hsLang=de'
    },
    type: 'workshop',
    featured: true,
    cta: {
      text: 'Register',
      url: 'https://wvib.de/events/26-1785?hsLang=de',
      type: 'register'
    }
  },
  {
    id: '24',
    title: 'WIPM Austria Christmas Event',
    description: {
      de: 'Am 14. Dezember ab 16 Uhr findet das letzte Event von [Women in Process Mining](https://de.linkedin.com/company/women-in-process-mining) Austria für dieses Jahr statt. Nach einem spannenden Impulsvortrag von Monika Leitner (Noreja) lassen wir das Jahr gemütlich auf einem der Wiener Christkindlmärkte ausklingen.',
      en: 'On 14 December from 4 pm, [Women in Process Mining](https://de.linkedin.com/company/women-in-process-mining) Austria hosts its last event of the year. After an inspiring keynote by Monika Leitner (Noreja), we wrap up the year together at one of Vienna\'s Christmas markets.'
    },
    date: new Date('2026-12-14T16:00:00+01:00'),
    location: {
      type: 'onsite',
      address: 'Vienna, Austria',
    },
    registration: {
      required: false,
    },
    type: 'conference',
    featured: true,
    speaker: {
      name: 'Monika Leitner',
      image: monikaLeitnerImage,
      role: {
        de: 'Impulsvortrag',
        en: 'Keynote'
      }
    },
    cta: {
      text: 'Learn more',
      url: 'https://de.linkedin.com/company/women-in-process-mining',
      type: 'learn-more'
    }
  },
  {
    id: '25',
    title: 'Webinar: Causal Process Mining & AI Context',
    description: {
      de: 'Webinar von [What\'s Your Baseline?](https://www.linkedin.com/company/75013536/) mit unserer Kollegin Monika Leitner: Wie Causal Process Mining Ursachen statt bloßer Korrelationen sichtbar macht und warum KI für belastbare Antworten den Kontext echter Prozessdaten braucht. Das Webinar fand live auf LinkedIn statt, 17:00–18:00 Uhr.',
      en: 'Webinar by [What\'s Your Baseline?](https://www.linkedin.com/company/75013536/) with our colleague Monika Leitner: how causal process mining reveals causes rather than mere correlations, and why AI needs the context of real process data to give reliable answers. The webinar was streamed on LinkedIn Live, 5:00–6:00 pm CET.'
    },
    date: new Date('2026-12-15T17:00:00+01:00'),
    endDate: new Date('2026-12-15T18:00:00+01:00'),
    location: {
      type: 'online',
      platform: 'LinkedIn Live',
    },
    registration: {
      required: false,
      url: 'https://www.linkedin.com/events/7536462391081877504/'
    },
    type: 'webinar',
    featured: true,
    speaker: {
      name: 'Monika Leitner',
      image: monikaLeitnerImage,
      role: {
        de: 'Speakerin',
        en: 'Speaker'
      }
    },
    cta: {
      text: 'Learn more',
      url: 'https://www.linkedin.com/events/7536462391081877504/',
      type: 'learn-more'
    }
  },
  {
    id: '26',
    title: 'Headless BPM (Arbeitstitel)',
    description: {
      de: 'Save the Date: Unser nächstes Event am Weizenbaum-Institut in Berlin richten wir wieder gemeinsam mit unserem Partner [Miragon](https://www.miragon.io/) aus. Arbeitstitel: Headless BPM. Programm, Uhrzeit und Anmeldung folgen in Kürze.',
      en: 'Save the date: our next event at the Weizenbaum Institute in Berlin, again hosted together with our partner [Miragon](https://www.miragon.io/). Working title: Headless BPM. Program, times and registration will follow soon.'
    },
    date: new Date('2027-03-10'),
    location: {
      type: 'onsite',
      address: 'Weizenbaum-Institut, Hardenbergstr. 32, 10623 Berlin, Germany',
    },
    registration: {
      required: false,
    },
    type: 'conference',
    featured: true,
  },
  {
    id: '27',
    title: 'Agentic AI trifft Prozessmanagement',
    description: {
      de: 'Meetup an der [FHNW](https://www.fhnw.ch/) in Basel, gemeinsam mit unserem Partner [Miragon](https://www.miragon.io/) und in Kooperation mit der FHNW Hochschule für Wirtschaft: Wie verändern KI-Agenten unsere Arbeit und unser Lernen? Drei Perspektiven aus Weiterbildung, Praxis und Forschung. Achim Dannecker (FHNW) gibt Impulse für Schweizer KMU und die Weiterbildung, Dominik Horn (Miragon) zeigt „Die Agentic Factory: Wie sich administrative Prozesse selbst verbessern können“, und Prof. Dr. Jan Mendling (Humboldt-Universität zu Berlin, Co-Founder von Noreja) spricht über „Agentic Solutions for Process Intelligence“. Moderation: Thomas Heinrichs (Miragon). 18:00–20:00 Uhr, danach Q&A beim Apéro mit Open End. Die Vorträge sind auf Deutsch, die Teilnahme ist kostenlos, eine Anmeldung ist erforderlich: [Programm und Anmeldung bei der FHNW](https://gpmpm.iwi.hsw.fhnw.ch/blog-post.html?id=26).',
      en: 'Meetup at [FHNW](https://www.fhnw.ch/en/) in Basel, together with our partner [Miragon](https://www.miragon.io/) and in cooperation with the FHNW School of Business: how are AI agents changing the way we work and learn? Three perspectives from continuing education, practice and research. Achim Dannecker (FHNW) shares impulses for Swiss SMEs and continuing education, Dominik Horn (Miragon) presents "The Agentic Factory: how administrative processes can improve themselves", and Prof. Dr. Jan Mendling (Humboldt-Universität zu Berlin, co-founder of Noreja) speaks on "Agentic Solutions for Process Intelligence". Moderated by Thomas Heinrichs (Miragon). 6:00–8:00 pm, followed by Q&A over an apéro, open end. The talks are in German; attendance is free, registration is required: [program and registration at FHNW](https://gpmpm.iwi.hsw.fhnw.ch/blog-post.html?id=26).'
    },
    date: new Date('2027-02-25T18:00:00+01:00'),
    endDate: new Date('2027-02-25T20:00:00+01:00'),
    location: {
      type: 'onsite',
      address: 'FHNW Campus Dreispitz, Dornacherstrasse 394, 4053 Basel, Switzerland',
    },
    registration: {
      required: true,
      url: 'https://gpmpm.iwi.hsw.fhnw.ch/blog-post.html?id=26#anmeldung'
    },
    type: 'conference',
    featured: true,
    speaker: {
      name: 'Prof. Dr. Jan Mendling',
      image: janMendlingImage,
      role: {
        de: 'Speaker · Co-Founder Noreja',
        en: 'Speaker · Co-founder of Noreja'
      }
    },
    cta: {
      text: 'Register',
      url: 'https://gpmpm.iwi.hsw.fhnw.ch/blog-post.html?id=26#anmeldung',
      type: 'register'
    }
  }
];

export const getUpcomingEvents = (): EventData[] => {
  const now = new Date();
  return eventData
    .filter(event => event.date > now)
    .sort((a, b) => a.date.getTime() - b.date.getTime());
};

export const getPastEvents = (): EventData[] => {
  const now = new Date();
  return eventData
    .filter(event => event.date <= now)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
};

export const getFeaturedEvents = (): EventData[] => {
  return getUpcomingEvents().filter(event => event.featured);
};

// Helper function to get event description based on language
export const getEventDescription = (event: EventData, language: 'de' | 'en'): string => {
  return event.description[language];
};