/* ==========================================================================
   PLYAVI RESIDENCY — Interactive UI Controller (ETHGlobal Flow)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data: Week -1 Sprint Days
     ------------------------------------------------------------------------ */
  const SPRINT_DAYS = {
    '-07': {
      code: 'DAY -07 // IMMERSION',
      milestone: 'DELIVERABLE: PROBLEM CHARTER',
      title: 'Arrival, Neighborhood Immersion & Host Partner Roundtable',
      summary:
        'Fellows move into the residency house seven days before the main conference. Local NGOs, municipal researchers, and grassroots organizers lead field walks and walk through the real human, legal, and connectivity constraints behind each issue.',
      morning: 'City briefing, neighborhood site visits, and stakeholder interviews.',
      afternoon: 'Squad formation pairing local domain leads with protocol & UI builders.',
      evening: 'Communal dinner + open problem charter sign-off with host partners.'
    },
    '-06': {
      code: 'DAY -06 // ARCHITECTURE',
      milestone: 'DELIVERABLE: MINIMAL CHAIN SPEC',
      title: 'Constraint Mapping & Pragmatic System Design',
      summary:
        'Teams map what actually belongs on-chain versus off-chain. We audit low-end Android performance, local bandwidth limits, KYC/regulatory exposure, and language needs before writing smart contracts.',
      morning: 'Data-flow & threat-model workshops with host-country legal & security peers.',
      afternoon: 'Wireframing mobile-first UX and drafting minimal contract interfaces.',
      evening: 'Design critique: stripping out unnecessary crypto friction.'
    },
    '-05': {
      code: 'DAY -05 // CORE BUILD',
      milestone: 'DELIVERABLE: TESTNET + API',
      title: 'Protocol Rails, Account Abstraction & Core Backend',
      summary:
        'Head-down engineering day. Squads deploy core contracts to L2 testnets, configure gas sponsorship or social recovery so citizens never need seed phrases, and wire up local data feeds.',
      morning: 'Smart contract implementation, unit tests, and oracle/attestation adapters.',
      afternoon: 'Frontend integration, local currency/unit formatting, and offline caching.',
      evening: 'Lightning check-in across all squads to unblock dependencies.'
    },
    '-04': {
      code: 'DAY -04 // FIELD TEST',
      milestone: 'DELIVERABLE: USER FEEDBACK LOG',
      title: 'Mid-Week Field Testing With Local Community Users',
      summary:
        'Halfway through Week -1, prototypes leave the residency studio. Teams put live builds directly into the hands of partner NGOs, street merchants, or community organizers on their actual phones.',
      morning: 'Live usability sessions in the neighborhood with local translators.',
      afternoon: 'Triage of real-world failure modes: latency, confusing copy, onboarding drops.',
      evening: 'Pivot & scope reset based on real user friction.'
    },
    '-03': {
      code: 'DAY -03 // HARDENING',
      milestone: 'DELIVERABLE: LOCALIZED BETA',
      title: 'Localization, Resilience & Low-Friction Onboarding',
      summary:
        'Teams translate interfaces into host languages, add SMS/QR fallbacks where data is patchy, run security sanity checks on escrow or voting flows, and lock feature scope.',
      morning: 'Full localization pass and accessibility verification on low-RAM devices.',
      afternoon: 'Contract invariant checks, role-permission review, and deployment scripts.',
      evening: 'Dry run of end-to-end flows with host partner operators.'
    },
    '-02': {
      code: 'DAY -02 // HANDOFF',
      milestone: 'DELIVERABLE: OSS REPO & GRANTS BRIEF',
      title: 'Open-Source Packaging & Local Maintainer Training',
      summary:
        'Code only matters if local teams can run and fork it after Week -1. Squads finalize MIT/Apache repositories, operator playbooks, and public-goods funding proposals.',
      morning: 'Reproducible Docker/deployment docs + admin key handoff checklists.',
      afternoon: 'Hands-on training session with local technical stewards.',
      evening: 'Drafting Gitcoin / Octant / RetroPGF impact briefs.'
    },
    '-01': {
      code: 'DAY -01 // HOST DEMO',
      milestone: 'DELIVERABLE: CIVIC SIGN-OFF',
      title: 'Host-City Community Demo (Locals First)',
      summary:
        'Before any global conference attendee sees the work, we host an intimate demo night for the host city: local journalists, partner organizations, municipal labs, and neighborhood testers.',
      morning: 'Final polish, bug fixes, and printed bilingual field guides.',
      afternoon: 'Demo rehearsal focusing on civic outcomes rather than crypto buzzwords.',
      evening: 'Host-City Showcase & celebration dinner with local partners.'
    },
    '00': {
      code: 'DAY 00 // CONFERENCE KICKOFF',
      milestone: 'DELIVERABLE: LIVE PUBLIC LAUNCH',
      title: 'Devcon / ETHGlobal Public Goods Showcase',
      summary:
        'As Devcon, ETHGlobal, or the regional ETHConf opens its doors, Plyavi opens its field showcase—connecting shipped local prototypes with ecosystem mentors, auditors, and public-goods funders.',
      morning: 'Conference doors open; fellows join panels & hackathons with working civic rails.',
      afternoon: 'Plyavi Open House & grant-matching roundtable with ecosystem stewards.',
      evening: 'Ongoing post-conference pilot monitoring with host-country leads.'
    }
  };

  /* ------------------------------------------------------------------------
     2. Data: Conference Circuits
     ------------------------------------------------------------------------ */
  const CIRCUITS = {
    devcon: {
      coord: 'FEATURED CIRCUIT // DEVCON WEEK -1',
      name: 'Plyavi × Devcon Host-Nation Week -1',
      desc: "Anchored one week prior to the Ethereum Foundation's Devcon, this flagship 25-person residency brings protocol architects and local civic technologists together to address high-impact national bottlenecks—from inflation-resilient community savings to transparent disaster-relief disbursement.",
      window: 'T-07 to T-01 before Devcon Day 1',
      cohort: '15 Global Fellows + 10 Local Builders & NGOs',
      issues: 'Inflation hedging, informal merchant rails, climate aid',
      constraints: 'Sub-cent L2 fees, local fiat ramps, offline/SMS fallback',
      tags: ['Account Abstraction', 'ZK Attestations', 'Local Stablecoin Rails', 'Open Civic APIs'],
      selectValue: 'Devcon Week -1'
    },
    ethglobal: {
      coord: 'CIRCUIT 02 // ETHGLOBAL PRE-SPRINT',
      name: 'ETHGlobal Flagship Week -1',
      desc: 'Before ETHGlobal hackathons kick off on Friday night, Plyavi convenes a focused 7-day residency in hubs like Bangkok, Brussels, Taipei, Buenos Aires, or San Francisco—turning local civic briefs into open-source SDKs and community pilots.',
      window: '7 days leading up to ETHGlobal Friday Kickoff',
      cohort: '16 Builders + Local University & Civic Partners',
      issues: 'Open city data, youth onboarding, cross-border worker payouts',
      constraints: 'Rapid modular SDKs, bilingual docs, gasless onboarding',
      tags: ['Passkey Wallets', 'Attestation Schemas', 'Gasless Relayers', 'Public APIs'],
      selectValue: 'ETHGlobal Flagship Week -1'
    },
    ethcc: {
      coord: 'CIRCUIT 03 // EUROPEAN CIVIC',
      name: 'EthCC & EU Municipal Commons',
      desc: 'Timed a week before EthCC and European Ethereum summits, this residency partners with civic labs, energy co-ops, and municipal transparency groups to prototype privacy-preserving governance and verifiable public procurement.',
      window: 'T-07 to T-01 before EthCC Opening Day',
      cohort: '18 Fellows + European Civic Researchers',
      issues: 'Citizen assemblies, participatory budgeting, local energy co-ops',
      constraints: 'GDPR-aligned zero-knowledge proofs, eIDAS-friendly UX, audit trails',
      tags: ['ZK-ID / Semaphore', 'MACI Voting', 'GDPR Privacy', 'Cooperative Treasuries'],
      selectValue: 'EthCC / European Civic'
    },
    regional: {
      coord: 'CIRCUIT 04 // REGIONAL ETHCONFS',
      name: 'ETHKenya · ETHIndia · ETHLatam Week -1',
      desc: 'Designed around regional ETH conferences where mobile-first adoption meets urgent real-economy needs. Over 60% of seats come from local builder communities solving neighborhood credit, provenance, and civic verification.',
      window: '7 days prior to Regional ETHConf Opening',
      cohort: '20+ Builders (60%+ Regional & Local Fellows)',
      issues: 'Digital ROSCAs, smallholder supply-chain proofs, public clinic records',
      constraints: 'USSD/SMS compatibility, low-RAM Android PWAs, mobile-money bridges',
      tags: ['Mobile-First PWA', 'Safe Multisig', 'SMS / USSD Bridge', 'Micro-Attestations'],
      selectValue: 'Regional (ETHKenya / ETHIndia / ETHLatam)'
    }
  };

  /* ------------------------------------------------------------------------
     3. Data: Problem Track Briefs
     ------------------------------------------------------------------------ */
  const TRACK_BRIEFS = {
    'flood-aid': {
      code: 'TRK-01 // CLIMATE & RELIEF',
      title: 'Parametric Flood & Disaster Mutual Aid',
      problem:
        'During seasonal monsoon or coastal flooding, emergency relief funds often take weeks to clear multi-layer intermediaries—while affected households need immediate cash for clean water, shelter, and medicine within hours.',
      why:
        'Smart-contract escrow paired with verifiable rainfall/river-gauge oracles enables transparent, automatic disbursements without gatekeeping, while privacy-preserving claim vouchers protect recipient dignity.',
      mvp:
        'An L2 parametric relief vault connected to open weather/sensor feeds, plus a mobile claim link redeemable through local merchant vouchers or mobile-money agents.',
      roles: ['Solidity / Escrow Engineer', 'Oracle & Data Dev', 'Mobile PWA Designer', 'Local Relief NGO Lead']
    },
    'merchant-rails': {
      code: 'TRK-02 // FINANCIAL INCLUSION',
      title: 'Zero-Fee Local QR-to-Stablecoin Settlement',
      problem:
        'Small neighborhood vendors and worker cooperatives lose 2.5–5% of thin margins to payment processors or face unstable local currency swings while waiting days for settlement.',
      why:
        'Gas-sponsored L2 transfers and passkey smart wallets let merchants accept instant digital settlement at near-zero fees without memorizing seed phrases or holding volatile tokens.',
      mvp:
        'A progressive web POS generating local-currency QR invoices, gasless paymaster settlement, and an integrated directory of vetted local liquidity off-ramps.',
      roles: ['Account Abstraction Dev', 'Frontend / QR UX', 'Local Liquidity Partner', 'Field Tester']
    },
    'participatory-budget': {
      code: 'TRK-03 // CIVIC GOVERNANCE',
      title: 'Private Participatory City Budgeting',
      problem:
        'Municipal participatory budgeting portals frequently suffer from low trust, ballot coercion, or opaque tallying—discouraging marginalized neighborhoods from voting on local public works.',
      why:
        'Zero-knowledge residency attestations and collusion-resistant voting (e.g., MACI-style encrypted ballots) let residents prove neighborhood eligibility and verify final tallies without exposing how individuals voted.',
      mvp:
        'A lightweight citizen ballot app with anonymous residency claim codes, encrypted quadratic voting on L2, and a public verifiable tally dashboard.',
      roles: ['ZK / Semaphore Engineer', 'Civic UX Researcher', 'Backend API Dev', 'Municipal Partner']
    },
    'tender-watch': {
      code: 'TRK-04 // INFRASTRUCTURE',
      title: 'Public Procurement & Milestone Watch',
      problem:
        'Citizens rarely have an accessible way to track whether funded street repairs, school renovations, or water lines actually hit promised milestones—while whistleblowers fear tampering or deletion of public records.',
      why:
        'Immutable attestation schemas (EAS) and timestamped IPFS evidence logs create tamper-evident records of contractor milestones verified jointly by engineers and local residents.',
      mvp:
        'A neighborhood map linking public infrastructure tenders to geo-tagged citizen photo attestations and milestone-gated public-grant tracking.',
      roles: ['Attestation / Graph Dev', 'Mapping / Frontend Engineer', 'Investigative Journalist', 'Civic Lab']
    },
    'rosca-circles': {
      code: 'TRK-05 // FINANCIAL INCLUSION',
      title: 'Digital ROSCA & Community Credit Circles',
      problem:
        'Millions rely on rotating savings and credit associations (Chamas, Tandas, Chit Funds) managed on paper or chat threads, making record-keeping fragile and leaving members with no portable credit proof.',
      why:
        'Lightweight multisig treasuries and verifiable contribution attestations preserve the social trust of community circles while automating payout queues and creating portable reputation.',
      mvp:
        'A low-bandwidth PWA for group treasurers with 2-of-3 social recovery, automated round reminders, and exportable verifiable contribution history.',
      roles: ['Safe / Smart Wallet Dev', 'Mobile / Offline PWA Dev', 'Community Organizer', 'Product Designer']
    },
    'air-water-depin': {
      code: 'TRK-06 // CLIMATE & RELIEF',
      title: 'Citizen Air & Water Quality Attestation',
      problem:
        'Communities living near industrial zones or congested corridors often lack trusted, tamper-proof environmental monitoring records when advocating for remediation or public health action.',
      why:
        'Hardware-signed sensor payloads anchored via cryptographic digests prevent silent retroactive alteration of pollution logs, giving local journalists and health advocates credible public datasets.',
      mvp:
        'An open firmware bridge signing commodity air/water sensor readings, paired with a public neighborhood dashboard and alert feed.',
      roles: ['IoT / Firmware Engineer', 'Data Pipeline Dev', 'Frontend Visualization', 'Environmental NGO']
    }
  };

  /* ------------------------------------------------------------------------
     4. Theme Switcher (Dark ETHGlobal Mode <-> Light Alabaster Mode)
     ------------------------------------------------------------------------ */
  const rootEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const mobileThemeToggle = document.getElementById('mobileThemeToggle');

  function syncThemeUI(theme) {
    const isLight = theme === 'light';
    if (themeLabel) {
      themeLabel.textContent = isLight ? 'DARK' : 'LIGHT';
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }
    if (mobileThemeToggle) {
      mobileThemeToggle.textContent = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    }
  }

  function applyTheme(theme) {
    rootEl.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('plyavi-theme', theme);
    } catch {
      /* Ignore storage restrictions */
    }
    syncThemeUI(theme);
  }

  syncThemeUI(rootEl.getAttribute('data-theme') || 'dark');

  [themeToggle, mobileThemeToggle].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      const current = rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light');
    });
  });

  /* ------------------------------------------------------------------------
     5. Shared Modal Helpers
     ------------------------------------------------------------------------ */
  function openModalElement(modalEl) {
    if (!modalEl) return;
    modalEl.removeAttribute('hidden');
    document.body.classList.add('modal-open');
  }

  function closeModalElement(modalEl) {
    if (!modalEl) return;
    modalEl.setAttribute('hidden', '');
    if (!document.querySelector('.modal-backdrop:not([hidden])')) {
      document.body.classList.remove('modal-open');
    }
  }

  /* ------------------------------------------------------------------------
     5. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isHidden = mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileDrawer.removeAttribute('hidden');
        menuToggle.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Residencies Circuit Filter & Detail Modal
     ------------------------------------------------------------------------ */
  const circuitFilterBtns = document.querySelectorAll('[data-circuit-filter]');
  const residencyCards = document.querySelectorAll('[data-circuit-group]');

  circuitFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.circuitFilter;
      circuitFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      residencyCards.forEach((card) => {
        const groups = (card.dataset.circuitGroup || '').split(/\s+/);
        if (target === 'all' || groups.includes(target)) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  const circuitModal = document.getElementById('circuitModal');
  const circuitModalCoord = document.getElementById('circuitModalCoord');
  const circuitModalTitle = document.getElementById('circuitModalTitle');
  const circuitModalDesc = document.getElementById('circuitModalDesc');
  const circuitModalWindow = document.getElementById('circuitModalWindow');
  const circuitModalCohort = document.getElementById('circuitModalCohort');
  const circuitModalIssues = document.getElementById('circuitModalIssues');
  const circuitModalConstraints = document.getElementById('circuitModalConstraints');
  const circuitModalTags = document.getElementById('circuitModalTags');
  const applyFromCircuitBtn = document.getElementById('applyFromCircuitBtn');

  let selectedCircuitValue = CIRCUITS.devcon.selectValue;

  document.querySelectorAll('.inspect-circuit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.circuitId;
      const data = CIRCUITS[id];
      if (!data) return;

      selectedCircuitValue = data.selectValue;
      circuitModalCoord.textContent = data.coord;
      circuitModalTitle.textContent = data.name;
      circuitModalDesc.textContent = data.desc;
      circuitModalWindow.textContent = data.window;
      circuitModalCohort.textContent = data.cohort;
      circuitModalIssues.textContent = data.issues;
      circuitModalConstraints.textContent = data.constraints;

      circuitModalTags.innerHTML = '';
      data.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        circuitModalTags.appendChild(span);
      });

      openModalElement(circuitModal);
    });
  });

  /* ------------------------------------------------------------------------
     7. Problem Tracks Filter & Brief Modal
     ------------------------------------------------------------------------ */
  const trackFilterBtns = document.querySelectorAll('[data-track-filter]');
  const trackCards = document.querySelectorAll('[data-track-category]');

  trackFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.trackFilter;
      trackFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      trackCards.forEach((card) => {
        if (category === 'all' || card.dataset.trackCategory === category) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  const trackModal = document.getElementById('trackModal');
  const trackModalCode = document.getElementById('trackModalCode');
  const trackModalTitle = document.getElementById('trackModalTitle');
  const trackModalProblem = document.getElementById('trackModalProblem');
  const trackModalWhy = document.getElementById('trackModalWhy');
  const trackModalMvp = document.getElementById('trackModalMvp');
  const trackModalRoles = document.getElementById('trackModalRoles');
  const applyToTrackBtn = document.getElementById('applyToTrackBtn');

  let currentTrackTitle = '';

  document.querySelectorAll('.inspect-track-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const brief = TRACK_BRIEFS[btn.dataset.trackId];
      if (!brief) return;

      currentTrackTitle = brief.title;
      trackModalCode.textContent = brief.code;
      trackModalTitle.textContent = brief.title;
      trackModalProblem.textContent = brief.problem;
      trackModalWhy.textContent = brief.why;
      trackModalMvp.textContent = brief.mvp;

      trackModalRoles.innerHTML = '';
      brief.roles.forEach((role) => {
        const span = document.createElement('span');
        span.textContent = role;
        trackModalRoles.appendChild(span);
      });

      openModalElement(trackModal);
    });
  });

  /* ------------------------------------------------------------------------
     8. Week -1 Schedule Switcher
     ------------------------------------------------------------------------ */
  const dayTabs = document.querySelectorAll('.day-tab');
  const sprintDayCode = document.getElementById('sprintDayCode');
  const sprintMilestone = document.getElementById('sprintMilestone');
  const sprintTitle = document.getElementById('sprintTitle');
  const sprintSummary = document.getElementById('sprintSummary');
  const sprintMorning = document.getElementById('sprintMorning');
  const sprintAfternoon = document.getElementById('sprintAfternoon');
  const sprintEvening = document.getElementById('sprintEvening');

  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = SPRINT_DAYS[tab.dataset.day];
      if (!data) return;

      dayTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      sprintDayCode.textContent = data.code;
      sprintMilestone.textContent = data.milestone;
      sprintTitle.textContent = data.title;
      sprintSummary.textContent = data.summary;
      sprintMorning.textContent = data.morning;
      sprintAfternoon.textContent = data.afternoon;
      sprintEvening.textContent = data.evening;
    });
  });

  /* ------------------------------------------------------------------------
     9. Multi-Role Application Modal
     ------------------------------------------------------------------------ */
  const applyModal = document.getElementById('applyModal');
  const applyModalTitle = document.getElementById('applyModalTitle');
  const modalTabs = document.querySelectorAll('.modal-tab');
  const formPanes = document.querySelectorAll('.form-pane');
  const applicationForm = document.getElementById('applicationForm');
  const formError = document.getElementById('formError');
  const receiptPane = document.getElementById('receiptPane');
  const receiptPreview = document.getElementById('receiptPreview');
  const resetApplicationBtn = document.getElementById('resetApplicationBtn');
  const copyReceiptBtn = document.getElementById('copyReceiptBtn');

  let activeRoleTab = 'builder';

  const TAB_TITLES = {
    builder: 'Apply as Week -1 Fellow',
    partner: 'Propose a Host-Country Issue',
    sponsor: 'Partner as Ecosystem Steward'
  };

  function setActiveRoleTab(role) {
    activeRoleTab = role;
    applyModalTitle.textContent = TAB_TITLES[role] || 'Apply as Week -1 Fellow';

    modalTabs.forEach((t) => {
      const isMatch = t.dataset.modalTab === role;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    formPanes.forEach((pane) => {
      if (pane.dataset.pane === role) {
        pane.removeAttribute('hidden');
      } else {
        pane.setAttribute('hidden', '');
      }
    });

    formError.setAttribute('hidden', '');
    receiptPane.setAttribute('hidden', '');
    applicationForm.removeAttribute('hidden');
  }

  function openBuilderWithCircuit(circuitValue) {
    setActiveRoleTab('builder');
    const circuitSelect = applicationForm.querySelector('[name="builderCircuit"]');
    if (circuitSelect && circuitValue) {
      circuitSelect.value = circuitValue;
    }
    openModalElement(applyModal);
  }

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      setActiveRoleTab(trigger.dataset.openModal || 'builder');
      openModalElement(applyModal);
    });
  });

  document.querySelectorAll('[data-apply-circuit]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openBuilderWithCircuit(trigger.dataset.applyCircuit);
    });
  });

  if (applyFromCircuitBtn) {
    applyFromCircuitBtn.addEventListener('click', () => {
      closeModalElement(circuitModal);
      openBuilderWithCircuit(selectedCircuitValue);
    });
  }

  if (applyToTrackBtn) {
    applyToTrackBtn.addEventListener('click', () => {
      closeModalElement(trackModal);
      setActiveRoleTab('builder');
      const pitchField = applicationForm.querySelector('[name="builderPitch"]');
      if (pitchField && currentTrackTitle) {
        pitchField.value = `Interested in Track: ${currentTrackTitle}. `;
      }
      openModalElement(applyModal);
    });
  }

  modalTabs.forEach((tab) => {
    tab.addEventListener('click', () => setActiveRoleTab(tab.dataset.modalTab));
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModalElement(document.getElementById(btn.dataset.closeModal));
    });
  });

  [circuitModal, trackModal, applyModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModalElement(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModalElement(circuitModal);
      closeModalElement(trackModal);
      closeModalElement(applyModal);
    }
  });

  applicationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formError.setAttribute('hidden', '');

    const getVal = (name) => {
      const el = applicationForm.querySelector(`[name="${name}"]`);
      return el ? el.value.trim() : '';
    };

    let payload = null;

    if (activeRoleTab === 'builder') {
      const name = getVal('builderName');
      const contact = getVal('builderContact');
      const link = getVal('builderLink');
      const pitch = getVal('builderPitch');
      const early = applicationForm.querySelector('[name="builderEarly"]').checked;

      if (!name || !contact || !link || !pitch) {
        formError.textContent = 'Please complete all required builder fields (Name, Contact, Link, and Problem Pitch).';
        formError.removeAttribute('hidden');
        return;
      }

      payload = {
        submissionType: 'PLYAVI_BUILDER_FELLOW',
        submittedAt: new Date().toISOString(),
        name,
        contact,
        craft: getVal('builderRole'),
        targetCircuit: getVal('builderCircuit'),
        portfolioOrGithub: link,
        localIssueFocus: pitch,
        commitsToWeekMinusOne: early
      };
    } else if (activeRoleTab === 'partner') {
      const org = getVal('partnerOrg');
      const city = getVal('partnerCity');
      const contact = getVal('partnerContact');
      const issue = getVal('partnerIssue');

      if (!org || !city || !contact || !issue) {
        formError.textContent = 'Please provide your organization, host city/country, contact info, and issue summary.';
        formError.removeAttribute('hidden');
        return;
      }

      payload = {
        submissionType: 'PLYAVI_HOST_PARTNER_ISSUE',
        submittedAt: new Date().toISOString(),
        organization: org,
        hostCityCountry: city,
        contact,
        nearestEthEvent: getVal('partnerEvent'),
        issueSummary: issue,
        desired7DayOutcome: getVal('partnerOutcome') || 'To be scoped with Plyavi advisory circle'
      };
    } else {
      const org = getVal('sponsorOrg');
      const contact = getVal('sponsorContact');

      if (!org || !contact) {
        formError.textContent = 'Please enter your foundation/DAO name and a contact handle or email.';
        formError.removeAttribute('hidden');
        return;
      }

      payload = {
        submissionType: 'PLYAVI_ECOSYSTEM_STEWARD',
        submittedAt: new Date().toISOString(),
        organization: org,
        contact,
        supportModel: getVal('sponsorSupport'),
        notes: getVal('sponsorNotes') || 'General residency support inquiry'
      };
    }

    receiptPreview.textContent = JSON.stringify(payload, null, 2);
    applicationForm.setAttribute('hidden', '');
    receiptPane.removeAttribute('hidden');
  });

  resetApplicationBtn.addEventListener('click', () => {
    receiptPane.setAttribute('hidden', '');
    applicationForm.removeAttribute('hidden');
  });

  copyReceiptBtn.addEventListener('click', async () => {
    const text = receiptPreview.textContent;
    const original = copyReceiptBtn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      copyReceiptBtn.textContent = 'Copied to Clipboard ✓';
    } catch {
      copyReceiptBtn.textContent = 'Select & Copy Above';
    }
    setTimeout(() => {
      copyReceiptBtn.textContent = original;
    }, 2000);
  });

  /* ------------------------------------------------------------------------
     10. Cohort Dispatch Form ("Get on the list")
     ------------------------------------------------------------------------ */
  const dispatchForm = document.getElementById('dispatchForm');
  const dispatchEmail = document.getElementById('dispatchEmail');
  const dispatchFeedback = document.getElementById('dispatchFeedback');

  if (dispatchForm && dispatchEmail && dispatchFeedback) {
    dispatchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = dispatchEmail.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      dispatchFeedback.removeAttribute('hidden');
      dispatchFeedback.classList.remove('is-success', 'is-error');
      if (!valid) {
        dispatchFeedback.classList.add('is-error');
        dispatchFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      dispatchFeedback.classList.add('is-success');
      dispatchFeedback.textContent = `DISPATCH REGISTERED (LOCAL PREVIEW): ${email}`;
      dispatchEmail.value = '';
    });
  }
})();
