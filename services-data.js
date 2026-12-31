window.PLACID_SERVICES = [
  {
    id: "infrastructure",
    index: "01",
    category: { de: "Infrastruktur", en: "Infrastructure" },
    name: { de: "Reality Check", en: "Reality Check" },
    price: "€199",
    billing: { de: "einmalig", en: "once" },
    card: {
      de: {
        human: "Ein klarer Blick auf Ihre IT – und ein Plan, was zuerst passiert.",
        systems: "Inventar, Risiken und Prioritäten für eine definierte Umgebung."
      },
      en: {
        human: "A clear look at your IT — and a plan of what to do first.",
        systems: "Inventory, risk and prioritisation for a defined environment."
      }
    },
    offerings: [
      {
        id: "reality-check",
        name: { de: "Infrastructure Reality Check", en: "Infrastructure Reality Check" },
        price: "€199",
        billing: { de: "einmalig", en: "once" },
        copy: {
          de: {
            human: "Sie erfahren, was Ihre Infrastruktur wirklich kann – und wo Sie zuerst handeln sollten. Das Ergebnis ist ein lesbarer Plan, kein Audit-Roman.",
            systems: "Erhebung von Systembestand, Zugriffen, Updates und Backup-Status mit Priorisierung offensichtlicher Risiken und Abhängigkeiten."
          },
          en: {
            human: "You learn what your infrastructure can really do — and where you should act first. The result is a readable plan, not an audit novel.",
            systems: "Collection of inventory, access, updates and backup status, with prioritisation of obvious risks and dependencies."
          }
        },
        limits: {
          de: ["1 Standort", "bis zu 2 Server", "5 Netzwerkgeräte", "10 Arbeitsplätze", "15 Nutzende", "bis zu 2 Stunden Analyse"],
          en: ["1 location", "up to 2 servers", "5 network devices", "10 workstations", "15 users", "up to 2 hours of assessment"]
        },
        includes: {
          de: ["Infrastrukturüberblick", "Grundprüfung von Zugriffen, Updates und Backup-Status", "Erkennung offensichtlicher Risiken", "Schriftliche, priorisierte Empfehlungen"],
          en: ["Infrastructure overview", "Basic review of access, updates and backup status", "Identification of obvious risks", "Written prioritised recommendations"]
        },
        excludes: {
          de: ["Penetrationstest", "Umfassender Sicherheitsaudit", "Restore-Test", "Umsetzung der Empfehlungen", "Umfangreiche Rekonstruktion von Dokumentation"],
          en: ["Penetration testing", "Full security audit", "Restore testing", "Implementation of recommendations", "Extensive documentation reconstruction"]
        },
        conditions: {
          de: "Zusätzliche Prüfzeit: €95/Stunde. Größere Umgebungen oder zusätzliche Standorte werden vorab kalkuliert.",
          en: "Additional assessment time: €95/hour. Larger environments or additional sites are priced in advance."
        }
      }
    ]
  },
  {
    id: "monitoring",
    index: "02",
    category: { de: "Monitoring", en: "Monitoring" },
    name: { de: "Pulse", en: "Pulse" },
    price: "ab €79",
    billing: { de: "pro Monat", en: "per month" },
    card: {
      de: {
        human: "Das Wichtigste bleibt sichtbar – ohne Helpdesk.",
        systems: "Verfügbarkeit, Ressourcen und Backup-Status mit klaren Prüfgrenzen."
      },
      en: {
        human: "The important things stay visible — without a helpdesk.",
        systems: "Availability, resources and backup status with clear review limits."
      }
    },
    offerings: [
      {
        id: "essentials",
        name: { de: "Placid Monitor Essentials", en: "Placid Monitor Essentials" },
        price: "€79",
        billing: { de: "pro Monat", en: "per month" },
        copy: {
          de: {
            human: "Verfügbarkeit, Ressourcen und Backup-Status bleiben im Blick – mit einem kurzen menschlichen Blick pro Monat und ohne Helpdesk-Charakter.",
            systems: "Automatisiertes Basic-Uptime- und Ressourcen-Monitoring, Backup-Job-Auslese und Alarme für vereinbarte kritische Ereignisse, plus bis zu 15 Minuten Review pro Monat."
          },
          en: {
            human: "Availability, resources and backup status stay in view — with a short human check each month and no helpdesk baggage.",
            systems: "Basic automated uptime and resource monitoring, backup-job extraction and alerts for agreed critical events, plus up to 15 minutes of review per month."
          }
        },
        limits: {
          de: ["1 Standort", "1 Server", "2 Netzwerkgeräte", "automatisiertes Monitoring", "bis zu 15 Minuten menschliche Prüfung pro Monat"],
          en: ["1 location", "1 server", "2 network devices", "automated monitoring", "up to 15 minutes of human review per month"]
        },
        includes: {
          de: ["Automatisierte Überwachung von Verfügbarkeit und Ressourcen", "Backup-Job-Status, soweit technisch auslesbar", "Alarme für vereinbarte kritische Ereignisse", "Monatliche Statusübersicht"],
          en: ["Automated availability and resource monitoring", "Backup-job status where technically readable", "Alerts for agreed critical events", "Monthly status overview"]
        },
        excludes: {
          de: ["Hands-on-Fehlerbehebung", "Helpdesk", "Restore-Arbeiten", "Notfallreaktion", "Vor-Ort-Einsätze"],
          en: ["Hands-on troubleshooting", "Helpdesk", "Restore work", "Emergency response", "On-site visits"]
        },
        conditions: {
          de: "Zusätzlicher Server: €25/Monat. Zusatzarbeit remote: €95/Stunde. Vor Ort: €110/Stunde + Reise. Nicht genutzte Monatszeit verfällt.",
          en: "Additional server: €25/month. Additional remote work: €95/hour. On-site: €110/hour + travel. Unused monthly time does not roll over."
        }
      },
      {
        id: "monitor",
        name: { de: "Placid Monitor", en: "Placid Monitor" },
        price: "ab €199",
        billing: { de: "pro Monat", en: "per month" },
        copy: {
          de: {
            human: "Mehr Tiefe und regelmäßige Begleitung: Alarme werden gesichtet, Berichte mit Handlungsempfehlungen, und der Alltag bleibt planbar.",
            systems: "Erweitertes System- und Ressourcen-Monitoring, Backup-/Update-Prüfungen, Alarm-Review und monatlicher Statusbericht mit bis zu 60 Minuten Review."
          },
          en: {
            human: "More depth and regular accompaniment: alerts are triaged, reports come with recommended actions, and the everyday stays predictable.",
            systems: "Extended system and resource monitoring, backup/update checks, alert review and a monthly report with up to 60 minutes of review."
          }
        },
        limits: {
          de: ["1 Standort", "bis zu 3 Server", "5 Netzwerkgeräte", "10 Arbeitsplätze", "15 Nutzende", "bis zu 60 Minuten Monitoring-Review pro Monat"],
          en: ["1 location", "up to 3 servers", "5 network devices", "10 workstations", "15 users", "up to 60 minutes of monitoring review per month"]
        },
        includes: {
          de: ["Alles aus Monitor Essentials", "Erweitertes System- und Ressourcen-Monitoring", "Prüfung von Backup- und Update-Status", "Sichtung und Einordnung von Alarmen", "Monatlicher Statusbericht"],
          en: ["Everything in Monitor Essentials", "Extended system and resource monitoring", "Backup and update-status checks", "Alert review and triage", "Monthly status report"]
        },
        excludes: {
          de: ["Unbegrenzte Fehlerbehebung", "Mitarbeiter-Helpdesk", "Restore-Arbeiten", "Größere Upgrades", "Notfallverfügbarkeit"],
          en: ["Unlimited troubleshooting", "Employee helpdesk", "Restore work", "Major upgrades", "Emergency availability"]
        },
        conditions: {
          de: "Zusätzlicher Server: €35/Monat. Zusatzarbeitsplatz: €5/Monat. Remote: €95/Stunde. Vor Ort: €110/Stunde + Reise. Nicht genutzte Monatszeit verfällt.",
          en: "Additional server: €35/month. Additional workstation: €5/month. Remote: €95/hour. On-site: €110/hour + travel. Unused monthly time does not roll over."
        }
      }
    ]
  },
  {
    id: "managed",
    index: "03",
    category: { de: "Managed Infrastructure", en: "Managed Infrastructure" },
    name: { de: "Core", en: "Core" },
    price: "ab €499",
    billing: { de: "pro Monat", en: "per month" },
    card: {
      de: {
        human: "Routine-Betrieb ab Ihrer Seite – Wartung, Updates und Administration im Rahmen.",
        systems: "Administration, Wartung und Betriebsverantwortung innerhalb vereinbarter Grenzen."
      },
      en: {
        human: "Routine operations on your side — maintenance, updates and administration within the frame.",
        systems: "Administration, maintenance and operational ownership within agreed limits."
      }
    },
    offerings: [
      {
        id: "managed",
        name: { de: "Managed Infrastructure", en: "Managed Infrastructure" },
        price: "ab €499",
        billing: { de: "pro Monat", en: "per month" },
        copy: {
          de: {
            human: "Sie können wieder arbeiten, das Maschinenhafte betreuen: Wartung, Updates und Administration laufen im vereinbarten Rahmen.",
            systems: "Routine-Administration, geplante Wartung, Updates, Zugriffsverwaltung, Backup-Konfigurationsprüfungen und quartalsweiser Review, bis zu 2 Stunden Hands-on pro Monat."
          },
          en: {
            human: "You can get back to running the business: maintenance, updates and administration run within the agreed frame.",
            systems: "Routine administration, scheduled maintenance, updates, access management, backup configuration checks and a quarterly review, up to 2 hours of hands-on work per month."
          }
        },
        limits: {
          de: ["1 Standort", "bis zu 3 Server", "5 Netzwerkgeräte", "15 Arbeitsplätze", "20 Nutzende", "bis zu 2 Stunden Administration pro Monat"],
          en: ["1 location", "up to 3 servers", "5 network devices", "15 workstations", "20 users", "up to 2 hours of administration per month"]
        },
        includes: {
          de: ["Alles aus Placid Monitor", "Geplante Wartung", "Vereinbarte Updates des Betriebssystems", "Routine-Administration", "Benutzer- und Zugriffsverwaltung", "Backup-Konfigurationsprüfungen", "Dokumentationspflege", "Quartalsweiser Service-Review"],
          en: ["Everything in Placid Monitor", "Scheduled maintenance", "Agreed operating system updates", "Routine administration", "User and access management", "Backup configuration checks", "Documentation maintenance", "Quarterly service review"]
        },
        excludes: {
          de: ["Unbegrenzter Helpdesk", "24/7-Verfügbarkeit", "Größere Migrationen", "Neue Infrastrukturprojekte", "Hardware und Lizenzen", "Unangekündigte Vor-Ort-Einsätze"],
          en: ["Unlimited helpdesk", "24/7 availability", "Major migrations", "New infrastructure projects", "Hardware and licenses", "Unscheduled on-site visits"]
        },
        conditions: {
          de: "Zusatzserver: €75/Monat. Zusatzarbeitsplatz: €15/Monat. Administration: €95/Stunde. Vor Ort: €110/Stunde + Reise. Nicht genutzte Monatszeit verfällt.",
          en: "Additional server: €75/month. Additional workstation: €15/month. Administration: €95/hour. On-site: €110/hour + travel. Unused monthly time does not roll over."
        }
      }
    ]
  },
  {
    id: "ai",
    index: "04",
    category: { de: "KI", en: "AI" },
    name: { de: "Flow", en: "Flow" },
    price: "ab €149",
    billing: { de: "pro Monat", en: "per month" },
    card: {
      de: {
        human: "Ihre eigene KI-Umgebung – und danach ein Assistent, der im Alltag nützlich bleibt.",
        systems: "Deployment, Agenten-Wartung und begrenzte Workflow-Betriebslogik."
      },
      en: {
        human: "Your own AI environment — and then an assistant that stays useful in the everyday.",
        systems: "Deployment, agent maintenance and bounded workflow operations."
      }
    },
    offerings: [
      {
        id: "ai-deployment",
        name: { de: "Placid AI Deployment", en: "Placid AI Deployment" },
        price: "ab €499",
        billing: { de: "pro Projekt", en: "per project" },
        copy: {
          de: {
            human: "Eine passende Umgebung aufsetzen und einsatzbereit machen – von der Anforderung bis zur Übergabe, ohne Demo-Abstand.",
            systems: "Lokale, Cloud- oder Hybrid-Deployment mit Einrichtung, Basis-Sicherung, einem Assistenten, einer Integration, Dokumentation und Einweisung."
          },
          en: {
            human: "Set up a suitable environment and make it ready to use — from requirement to handover, no demo gap.",
            systems: "Local, cloud or hybrid deployment with setup, basic security, one assistant, one integration, documentation and training."
          }
        },
        limits: {
          de: ["1 Standort", "1 KI-Umgebung", "1 Modell", "1 initialer Assistent", "1 einfache Integration", "bis zu 4 Stunden Einrichtung plus 1 Stunde Übergabe"],
          en: ["1 location", "1 AI environment", "1 model", "1 initial assistant", "1 simple integration", "up to 4 hours of setup plus 1 hour of handover"]
        },
        includes: {
          de: ["Anforderungsdiskussion", "Hardware-Eignungsprüfung", "Lokale, Cloud- oder Hybrid-Deployments", "Basis-Sicherung und Zugriffskonfiguration", "Konfiguration des initialen Assistenten", "Eine vereinbarte Integration", "Dokumentation und Übergabe"],
          en: ["Requirements discussion", "Hardware suitability assessment", "Local, cloud or hybrid deployment", "Basic security and access configuration", "Initial assistant configuration", "One agreed integration", "Documentation and handover"]
        },
        excludes: {
          de: ["Hardware-Beschaffung", "GPU-Server", "Komplexe Custom-Entwicklung", "Mehrere Integrationen", "Unbegrenzte Prompt-Optimierung", "Laufende Workflow-Unterstützung"],
          en: ["Hardware procurement", "GPU servers", "Complex custom development", "Multiple integrations", "Unlimited prompt optimisation", "Ongoing workflow support"]
        },
        conditions: {
          de: "Zusätzliche Integrationen und Workflows werden separat angeboten. Remote: €95/Stunde. Nicht genutzte Monatszeit verfällt.",
          en: "Additional integrations and workflows are quoted separately. Remote: €95/hour. Unused monthly time does not roll over."
        }
      },
      {
        id: "ai-workflows",
        name: { de: "Placid AI Workflows & Operations", en: "Placid AI Workflows & Operations" },
        price: "ab €149",
        billing: { de: "pro Monat", en: "per month" },
        copy: {
          de: {
            human: "Im Betrieb bleibt der Assistent nützlich: Checks, Wartung und kleine Anpassungen im monatlichen Rahmen.",
            systems: "Health Checks, Updates, Agenten-Konfiguration, definierte Fehlerüberwachung und monatlicher Review, bis zu 1 Stunde Anpassung."
          },
          en: {
            human: "In operation, the assistant stays useful: checks, maintenance and small adjustments within the monthly frame.",
            systems: "Health checks, updates, agent configuration, defined error monitoring and a monthly review, up to 1 hour of adjustments."
          }
        },
        limits: {
          de: ["1 KI-Umgebung", "bis zu 2 aktive Workflows", "bis zu 2 Integrationen", "1 Stunde Anpassung pro Monat"],
          en: ["1 AI environment", "up to 2 active workflows", "up to 2 integrations", "1 hour of adjustments per month"]
        },
        includes: {
          de: ["Health Checks der KI-Umgebung", "Wartung und Updates, soweit unterstützt", "Wartung der Agenten-Konfiguration", "Definierte Workflow-Fehlerüberwachung, soweit technisch möglich", "Kleine Anpassungen im monatlichen Rahmen", "Monatlicher Verbesserungsreview"],
          en: ["AI environment health checks", "Maintenance and updates where supported", "Agent configuration maintenance", "Defined workflow error monitoring where technically possible", "Small adjustments within the monthly allowance", "Monthly improvement review"]
        },
        excludes: {
          de: ["Unbegrenzte Workflow-Entwicklung", "Neue komplexe Agenten", "Größere Integrationen", "Custom-Software-Entwicklung", "Hardware und Drittanbieter-Kosten", "Garantierte Richtigkeit von KI-Ausgaben"],
          en: ["Unlimited workflow development", "New complex agents", "Major integrations", "Custom software development", "Hardware and third-party fees", "Guaranteed correctness of AI output"]
        },
        conditions: {
          de: "Neue Workflows ab ca. €199. Zusätzliche Integrationen und Workflows separat. Remote: €95/Stunde. Nicht genutzte Monatszeit verfällt.",
          en: "New workflows from approx. €199. Additional integrations and workflows quoted separately. Remote: €95/hour. Unused monthly time does not roll over."
        }
      }
    ]
  }
];

window.PLACID_WHO = {
  "reality-check": {
    de: "Wenn Sie wissen wollen, wo Ihre IT aktuell Schwachstellen hat – und was zuerst ansteht.",
    en: "If you want to know where your IT currently has weak spots — and what to do first."
  },
  essentials: {
    de: "Für kleine Umgebungen, in denen Verfügbarkeit und Backup im Blick bleiben sollen, ohne einen Helpdesk.",
    en: "For small environments where availability and backup need to stay in view without a helpdesk."
  },
  monitor: {
    de: "Für Teams, die mehr Tiefe, regelmäßige Reviews und klare nächste Schritte brauchen.",
    en: "For teams that need more depth, regular reviews and clear next steps."
  },
  managed: {
    de: "Für Unternehmen, die Routine-Betrieb abgleiten lassen und Wartung sowie Administration im Rahmen wollen.",
    en: "For businesses that want to hand over routine operations and keep maintenance and administration within an agreed frame."
  },
  "ai-deployment": {
    de: "Für Teams, die eine eigene KI-Umgebung aufsetzen und mit einem ersten Assistenten starten wollen.",
    en: "For teams that want to stand up their own AI environment and start with a first assistant."
  },
  "ai-workflows": {
    de: "Für Betriebe, die eine laufende KI-Umgebung wartet und Workflows schrittweise ausbauen.",
    en: "For operations running an AI environment that needs maintenance and step-by-step workflow expansion."
  }
};