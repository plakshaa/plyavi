/* ==========================================================================
   PLYAVI RESIDENCY — Interactive UI Controller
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
        'Fellows move into the residency house seven days before the main conference. Instead of a hackathon pitch night, local NGOs, municipal researchers, and grassroots organizers lead field walks and walk through the real human, legal, and connectivity constraints behind each issue.',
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
      coord: 'ARCHETYPE // DEVCON WEEK -1',
      name: 'Devcon Host-Nation Civic Sprint',
      status: 'APPLICATIONS OPEN FOR FELLOWS & LOCAL LEADS',
      desc: "Anchored one week prior to the Ethereum Foundation's Devcon, this flagship 25-person residency brings protocol architects and local civic technologists together to address high-impact national bottlenecks—from inflation-resilient community savings to transparent disaster-relief disbursement.",
      window: 'T-07 to T-01 before Devcon Day 1',
      cohort: '15 Global Fellows + 10 Local Builders & NGOs',
      issues: 'Inflation hedging, informal merchant rails, climate aid',
      constraints: 'Sub-cent L2 fees, local fiat ramps, offline/SMS fallback',
      tags: ['Account Abstraction', 'ZK Attestations', 'Local Stablecoin Rails', 'Open Civic APIs'],
      selectValue: 'Devcon Week -1',
      ctaText: 'Apply for Devcon Cohort →'
    },
    ethglobal: {
      coord: 'ARCHETYPE // ETHGLOBAL PRE-SPRINT',
      name: 'ETHGlobal Host-City Pre-Hackathon Residency',
      status: 'COHORT PLANNING · GLOBAL ROTATION',
      desc: 'Before ETHGlobal hackathons kick off on Friday night, Plyavi convenes a focused 7-day residency in cities like Bangkok, Brussels, Taipei, or San Francisco—turning local civic briefs into open-source SDKs and live public-goods bounties that hackathon teams can also extend.',
      window: '7 days leading up to ETHGlobal Friday Kickoff',
      cohort: '16 Builders + Local University & Civic Partners',
      issues: 'Open city data, youth onboarding, cross-border creator/worker payouts',
      constraints: 'Rapid modular SDKs, bilingual docs, gasless onboarding',
      tags: ['Passkey Wallets', 'Attestation Schemas', 'Gasless Relayers', 'Public APIs'],
      selectValue: 'ETHGlobal Flagship Week -1',
      ctaText: 'Apply for ETHGlobal Cohort →'
    },
    ethcc: {
      coord: 'ARCHETYPE // EUROPEAN CIVIC SUMMITS',
      name: 'EthCC & European Municipal Commons Sprint',
      status: 'PARTNER ISSUE SUBMISSIONS OPEN',
      desc: 'Timed a week before EthCC and major European Ethereum gatherings, this residency works alongside civic labs, energy co-ops, and municipal transparency groups to prototype privacy-preserving governance and verifiable public procurement.',
      window: 'T-07 to T-01 before EthCC Opening Day',
      cohort: '18 Fellows + European Civic Researchers',
      issues: 'Citizen assemblies, participatory budgeting, local energy co-ops',
      constraints: 'GDPR-aligned zero-knowledge proofs, eIDAS-friendly UX, audit trails',
      tags: ['ZK-ID / Semaphore', 'MACI Voting', 'GDPR Privacy', 'Cooperative Treasuries'],
      selectValue: 'EthCC / European Civic',
      ctaText: 'Apply for EthCC Cohort →'
    },
    regional: {
      coord: 'ARCHETYPE // REGIONAL CORRIDORS',
      name: 'ETHKenya / ETHIndia / ETHLatam Grassroots Week -1',
      status: 'LOCAL CO-HOST APPLICATIONS OPEN',
      desc: 'Designed around regional ETH conferences where mobile-first adoption meets urgent real-economy needs. Half or more of every regional cohort comes directly from local builder communities solving neighborhood credit, provenance, and civic verification.',
      window: '7 days prior to Regional ETHConf Opening',
      cohort: '20 Builders (60%+ Regional & Local Fellows)',
      issues: 'Digital ROSCAs, smallholder supply-chain proofs, public clinic records',
      constraints: 'USSD/SMS compatibility, low-RAM Android PWAs, mobile-money bridges',
      tags: ['Mobile-First PWA', 'Safe Multisig', 'SMS / USSD Bridge', 'Micro-Attestations'],
      selectValue: 'Regional (ETHKenya / ETHIndia / ETHLatam)',
      ctaText: 'Apply for Regional Cohort →'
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
      code: 'TRK-04 // LOCAL INFRASTRUCTURE',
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
     4. Mobile Navigation Drawer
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
     5. Sprint Schedule Switcher
     ------------------------------------------------------------------------ */
  const sprintTabs = document.querySelectorAll('.sprint-tab');
  const sprintDayCode = document.getElementById('sprintDayCode');
  const sprintMilestone = document.getElementById('sprintMilestone');
  const sprintTitle = document.getElementById('sprintTitle');
  const sprintSummary = document.getElementById('sprintSummary');
  const sprintMorning = document.getElementById('sprintMorning');
  const sprintAfternoon = document.getElementById('sprintAfternoon');
  const sprintEvening = document.getElementById('sprintEvening');

  sprintTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const dayKey = tab.dataset.day;
      const data = SPRINT_DAYS[dayKey];
      if (!data) return;

      sprintTabs.forEach((t) => {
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
     6. Conference Circuit Switcher
     ------------------------------------------------------------------------ */
  const circuitButtons = document.querySelectorAll('.circuit-btn');
  const circuitCoord = document.getElementById('circuitCoord');
  const circuitName = document.getElementById('circuitName');
  const circuitStatus = document.getElementById('circuitStatus');
  const circuitDesc = document.getElementById('circuitDesc');
  const circuitWindow = document.getElementById('circuitWindow');
  const circuitCohort = document.getElementById('circuitCohort');
  const circuitIssues = document.getElementById('circuitIssues');
  const circuitConstraints = document.getElementById('circuitConstraints');
  const circuitTags = document.getElementById('circuitTags');
  const circuitApplyBtn = document.getElementById('circuitApplyBtn');

  let activeCircuitSelectValue = CIRCUITS.devcon.selectValue;

  circuitButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.circuit;
      const data = CIRCUITS[key];
      if (!data) return;

      circuitButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      circuitCoord.textContent = data.coord;
      circuitName.textContent = data.name;
      circuitStatus.textContent = data.status;
      circuitDesc.textContent = data.desc;
      circuitWindow.textContent = data.window;
      circuitCohort.textContent = data.cohort;
      circuitIssues.textContent = data.issues;
      circuitConstraints.textContent = data.constraints;
      circuitApplyBtn.textContent = data.ctaText;
      activeCircuitSelectValue = data.selectValue;

      circuitTags.innerHTML = '';
      data.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'stack-pill mono-label';
        span.textContent = tag;
        circuitTags.appendChild(span);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Problem Tracks Filter & Brief Modal
     ------------------------------------------------------------------------ */
  const filterChips = document.querySelectorAll('.filter-chip');
  const trackCards = document.querySelectorAll('.track-card');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const category = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');

      trackCards.forEach((card) => {
        if (category === 'all' || card.dataset.category === category) {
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

  document.querySelectorAll('.inspect-track-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const trackId = btn.dataset.trackId;
      const brief = TRACK_BRIEFS[trackId];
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
        span.className = 'stack-pill mono-label';
        span.textContent = role;
        trackModalRoles.appendChild(span);
      });

      openModalElement(trackModal);
    });
  });

  /* ------------------------------------------------------------------------
     8. Application Modal (Builder / Local Partner / Steward)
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
    builder: 'Apply as Week -1 Builder Fellow',
    partner: 'Propose a Host-Country Issue',
    sponsor: 'Partner as Ecosystem Steward'
  };

  function setActiveRoleTab(role) {
    activeRoleTab = role;
    applyModalTitle.textContent = TAB_TITLES[role] || 'Join Week -1';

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

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const role = trigger.dataset.openModal || 'builder';
      setActiveRoleTab(role);

      if (trigger.id === 'circuitApplyBtn') {
        const circuitSelect = applicationForm.querySelector('[name="builderCircuit"]');
        if (circuitSelect) {
          circuitSelect.value = activeCircuitSelectValue;
        }
      }

      openModalElement(applyModal);
    });
  });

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
    tab.addEventListener('click', () => {
      setActiveRoleTab(tab.dataset.modalTab);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      closeModalElement(target);
    });
  });

  [trackModal, applyModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModalElement(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModalElement(trackModal);
      closeModalElement(applyModal);
    }
  });

  /* Form Validation & Dossier Receipt Generation */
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
})();
