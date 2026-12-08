/* ==========================================================================
   TwoRoots Consulting — Agentic Interactive Controller
   ========================================================================== */

(function () {
  const root = document.documentElement;

  /* 1. Theme Persistence & Toggle */
  const savedTheme = localStorage.getItem('tr-theme');
  if (savedTheme === 'light') {
    root.setAttribute('data-theme', 'light');
  }

  function updateThemeLabel(btn) {
    if (!btn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    btn.setAttribute('aria-label', isLight ? 'Switch to dark agentic theme' : 'Switch to light theme');
    btn.innerHTML = isLight
      ? '<span aria-hidden="true">☾</span><span>Dark</span>'
      : '<span aria-hidden="true">☀</span><span>Light</span>';
  }

  const themeBtn = document.getElementById('themeToggle');
  updateThemeLabel(themeBtn);
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (next === 'light') {
        root.setAttribute('data-theme', 'light');
      } else {
        root.removeAttribute('data-theme');
      }
      localStorage.setItem('tr-theme', next);
      updateThemeLabel(themeBtn);
    });
  }

  /* 2. Mobile Navigation Drawer (with resize safeguard) */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobilePanel = document.getElementById('mobilePanel');
  if (mobileToggle && mobilePanel) {
    mobileToggle.addEventListener('click', () => {
      const open = mobilePanel.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });

    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobilePanel.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && mobilePanel.classList.contains('open')) {
        mobilePanel.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 3. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* 4. Hero Live Agentic Workflow Simulator */
  const WORKFLOWS = {
    revenueOps: {
      title: 'Enterprise Deal & Governance Agent',
      metric: 'Governance Gate: 100% Auditable',
      steps: [
        {
          title: 'CRM Intake & Account Verification',
          detail: 'agent.intake -> Enterprise CRM & Contract Registry',
          badge: '42ms'
        },
        {
          title: 'Compliance & Approval Policy Reasoning',
          detail: 'policy.ruleCheck -> SLA, Risk & Pricing Guardrails',
          badge: '118ms'
        },
        {
          title: 'ERP Billing & Fulfillment Sync',
          detail: 'erp.ledgerSync -> Order-to-Cash & Partner Portal',
          badge: '64ms'
        },
        {
          title: 'Senior Human-in-the-Loop Signoff',
          detail: 'audit.queue -> Zero-gap approval packet ready',
          badge: 'Verified'
        }
      ]
    },
    partner: {
      title: 'Partner & Vendor Onboarding Copilot',
      metric: 'Cycle Time Target: -48% Friction',
      steps: [
        {
          title: 'Verification Packet Extraction',
          detail: 'doc.parse -> Tax ID, Compliance & Credential Checks',
          badge: '55ms'
        },
        {
          title: 'Directory & Contract Mapping',
          detail: 'crm.networkMap -> Partner Roster & Tier Terms',
          badge: '92ms'
        },
        {
          title: 'ERP Vendor & Payout Provisioning',
          detail: 'erp.vendorSync -> PeopleSoft / Workday Finance Link',
          badge: '71ms'
        },
        {
          title: 'Two-Way Partner Portal Activation',
          detail: 'portal.notify -> Automated welcome & status telemetry',
          badge: 'Live'
        }
      ]
    },
    customer: {
      title: 'Digital Customer Servicing Orchestrator',
      metric: 'Resolution: Omnichannel + Case Sync',
      steps: [
        {
          title: 'Intent & Sentiment Classification',
          detail: 'nlu.route -> Account, Billing, or Case Escalation',
          badge: '31ms'
        },
        {
          title: 'Unified Customer 360 Context Assembly',
          detail: 'crm.customer360 -> Case History + Entitlements',
          badge: '68ms'
        },
        {
          title: 'Compliant Response & Action Drafting',
          detail: 'ai.draft -> Guardrailed enterprise communication',
          badge: '104ms'
        },
        {
          title: 'Operations Team Escalation & Audit Trail',
          detail: 'case.handoff -> Two-way portal & CRM logging',
          badge: 'Logged'
        }
      ]
    }
  };

  const traceContainer = document.getElementById('traceList');
  const consoleMetric = document.getElementById('consoleMetric');
  const consoleTabs = document.querySelectorAll('.console-tab');
  const replayBtn = document.getElementById('replayTrace');
  let traceTimer = null;
  let activeWorkflowKey = 'revenueOps';

  function renderWorkflow(key) {
    if (!traceContainer || !WORKFLOWS[key]) return;
    activeWorkflowKey = key;
    const wf = WORKFLOWS[key];
    if (consoleMetric) consoleMetric.textContent = wf.metric;

    if (traceTimer) clearInterval(traceTimer);

    traceContainer.innerHTML = wf.steps
      .map(
        (step, idx) => `
      <div class="trace-step ${idx === 0 ? 'active' : ''}" data-step="${idx}">
        <div class="trace-idx">0${idx + 1}</div>
        <div>
          <div class="trace-label">${step.title}</div>
          <div class="trace-detail">${step.detail}</div>
        </div>
        <div class="trace-badge">${idx === 0 ? 'Running' : step.badge}</div>
      </div>`
      )
      .join('');

    let current = 0;
    traceTimer = setInterval(() => {
      const nodes = traceContainer.querySelectorAll('.trace-step');
      if (!nodes.length) return;
      if (nodes[current]) {
        nodes[current].classList.remove('active');
        nodes[current].classList.add('done');
        const badge = nodes[current].querySelector('.trace-badge');
        if (badge) badge.textContent = wf.steps[current].badge;
      }
      current += 1;
      if (current < nodes.length) {
        nodes[current].classList.add('active');
        const nextBadge = nodes[current].querySelector('.trace-badge');
        if (nextBadge) nextBadge.textContent = 'Running';
      } else {
        clearInterval(traceTimer);
      }
    }, 850);
  }

  if (consoleTabs.length) {
    consoleTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        consoleTabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        renderWorkflow(tab.dataset.workflow);
      });
    });
    renderWorkflow('revenueOps');
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => renderWorkflow(activeWorkflowKey));
  }

  /* 5. Interactive Agentic Scope Blueprint Configurator */
  const blueprintState = {
    platform: 'AI Solutions',
    sector: 'Enterprise Ops',
    goal: 'Assessment'
  };

  const BLUEPRINT_MAP = {
    Assessment: {
      track: '01 — CRM, ERP, AI Solutions Platform Assessment',
      summary:
        'Deep diagnostic across your current architecture, data flows, and underutilized capabilities — culminating in a prioritized transformation roadmap and 60-minute executive readout with Rama B & Ranjith.',
      lead: 'Senior Partner-Led Audit · Strategy + Architecture',
      tags: ['Architecture Audit', 'Prioritized Roadmap', '60-Min Executive Readout']
    },
    Optimization: {
      track: '02 — Process & Experience Optimization',
      summary:
        'End-to-end workflow mapping across customer, partner, and operational touchpoints to eliminate friction, modernize integrations, and guide adoption through change management.',
      lead: 'Workflow Redesign + Technical Delivery',
      tags: ['End-to-End Mapping', 'Friction Elimination', 'Change Management']
    },
    Advisory: {
      track: '03 — Strategic Transformation Advisory',
      summary:
        'Ongoing monthly executive advisory with both founding partners covering product roadmap oversight, regulatory & governance readiness, and priority architecture escalations.',
      lead: 'Ongoing Partner Retainer · Governance & Compliance',
      tags: ['Monthly Partner Sessions', 'Governance Oversight', 'Priority Escalations']
    }
  };

  const bpTitle = document.getElementById('bpTitle');
  const bpDesc = document.getElementById('bpDesc');
  const bpMeta = document.getElementById('bpMeta');
  const bpTags = document.getElementById('bpTags');
  const applyBpBtn = document.getElementById('applyBlueprint');

  function updateBlueprint() {
    if (!bpTitle || !bpDesc) return;
    const base = BLUEPRINT_MAP[blueprintState.goal] || BLUEPRINT_MAP.Assessment;
    bpTitle.textContent = `${base.track} (${blueprintState.platform})`;
    bpDesc.textContent = `Tailored for ${blueprintState.sector}: ${base.summary}`;
    if (bpMeta) bpMeta.textContent = base.lead;
    if (bpTags) {
      const tags = [blueprintState.platform, blueprintState.sector, ...base.tags];
      bpTags.innerHTML = tags.map((t) => `<span class="tech-tag">${t}</span>`).join('');
    }
  }

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const group = chip.dataset.group;
      const val = chip.dataset.value;
      if (!group || !val) return;
      blueprintState[group] = val;
      document.querySelectorAll(`.filter-chip[data-group="${group}"]`).forEach((c) => {
        c.classList.remove('active');
      });
      chip.classList.add('active');
      updateBlueprint();
    });
  });

  if (applyBpBtn) {
    applyBpBtn.addEventListener('click', () => {
      const msgField = document.getElementById('message');
      if (msgField) {
        msgField.value = `Interested in ${BLUEPRINT_MAP[blueprintState.goal].track} focused on ${blueprintState.platform} for ${blueprintState.sector}. Let's schedule a 30-minute discovery call.`;
        msgField.focus();
      }
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    });
  }

  updateBlueprint();

  /* 6. TwoRoots Discovery Copilot Modal (⌘K / Ctrl+K) */
  const copilotBackdrop = document.getElementById('copilotModal');
  const openCopilotBtns = document.querySelectorAll('[data-open-copilot]');
  const closeCopilotBtn = document.getElementById('closeCopilot');
  const copilotFeed = document.getElementById('copilotFeed');
  const copilotInput = document.getElementById('copilotInput');
  const copilotSend = document.getElementById('copilotSend');

  const KNOWLEDGE = [
    {
      match: ['compliance', 'governance', 'interoperability', 'mandate', 'audit', 'regulat'],
      answer:
        'TwoRoots brings deep enterprise experience with federal mandates, regulatory interoperability, and audit-ready workflows. We pair Product Strategy (Rama B) with end-to-end Technical Delivery (Ranjith) so compliance requirements turn into working CRM, ERP, and AI systems.'
    },
    {
      match: ['founder', 'rama', 'ranjith', 'team', 'who', 'partner'],
      answer:
        'Every engagement is led directly by our two Co-Founders & Managing Partners — never handed off to junior staff. Rama B leads Strategy & Product (Senior Product Owner experience across regulatory compliance, digital customer servicing, case management, and onboarding modernization). Ranjith leads Technology & Delivery (architecture, PeopleSoft, Workday, CRM/ERP/AI integration, and quality delivery).'
    },
    {
      match: ['service', 'assess', 'optim', 'advis', 'cost', 'price', 'differ', 'compare'],
      answer:
        'We offer three focused engagements: (01) CRM, ERP, AI Solutions Platform Assessment — diagnostic review, gap analysis, prioritized roadmap, and 60-min executive readout; (02) Process & Experience Optimization — end-to-end workflow mapping and implementation support; (03) Strategic Transformation Advisory — ongoing monthly sessions with both partners, roadmap oversight, and governance advisory.'
    },
    {
      match: ['intake', 'start', 'contact', 'schedule', 'call', 'book', 'email'],
      answer:
        'You can schedule a free 30-minute discovery call via the Contact form below (#contact), email info@tworootsconsulting.com (response within 24 business hours, Mon–Fri 9 AM–6 PM CST), or skip ahead using our New Client Intake Form (client-intake.html).'
    }
  ];

  function getCopilotReply(query) {
    const q = query.toLowerCase();
    for (const item of KNOWLEDGE) {
      if (item.match.some((kw) => q.includes(kw))) {
        return item.answer;
      }
    }
    return 'TwoRoots Consulting helps insurance, financial services, retail, banking, and mid-size enterprises assess, optimize, and modernize CRM, ERP, and AI Solutions. Ask about enterprise compliance, our 3 engagement tracks, our founders Rama B & Ranjith, or click "New Client Intake Form" to share your scope.';
  }

  function appendChat(role, text) {
    if (!copilotFeed) return;
    const div = document.createElement('div');
    div.className = `chat-bubble ${role}`;
    div.textContent = text;
    copilotFeed.appendChild(div);
    copilotFeed.scrollTop = copilotFeed.scrollHeight;
  }

  function openCopilot() {
    if (!copilotBackdrop) return;
    copilotBackdrop.classList.add('open');
    if (copilotInput) setTimeout(() => copilotInput.focus(), 50);
  }

  function closeCopilot() {
    if (!copilotBackdrop) return;
    copilotBackdrop.classList.remove('open');
  }

  openCopilotBtns.forEach((btn) => btn.addEventListener('click', openCopilot));
  if (closeCopilotBtn) closeCopilotBtn.addEventListener('click', closeCopilot);
  if (copilotBackdrop) {
    copilotBackdrop.addEventListener('click', (e) => {
      if (e.target === copilotBackdrop) closeCopilot();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (copilotBackdrop && copilotBackdrop.classList.contains('open')) {
        closeCopilot();
      } else {
        openCopilot();
      }
    } else if (e.key === 'Escape') {
      closeCopilot();
    }
  });

  function handleCopilotSubmit(text) {
    const clean = text.trim();
    if (!clean) return;
    appendChat('user', clean);
    setTimeout(() => {
      appendChat('agent', getCopilotReply(clean));
    }, 180);
  }

  if (copilotSend && copilotInput) {
    copilotSend.addEventListener('click', () => {
      handleCopilotSubmit(copilotInput.value);
      copilotInput.value = '';
    });
    copilotInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleCopilotSubmit(copilotInput.value);
        copilotInput.value = '';
      }
    });
  }

  document.querySelectorAll('.prompt-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      handleCopilotSubmit(chip.textContent || '');
    });
  });

  /* 7. Landing Contact Form Handler */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fname = document.getElementById('fname')?.value.trim() || '';
      const company = document.getElementById('company')?.value.trim() || 'your organization';
      const email = document.getElementById('email')?.value.trim() || '';
      const phone = document.getElementById('phone')?.value.trim() || 'Not provided';
      const message = document.getElementById('message')?.value.trim() || '';

      const subject = encodeURIComponent(`Discovery Call Request — ${company}`);
      const body = encodeURIComponent(
        `Name: ${fname}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\n\nInquiry:\n${message}`
      );

      formFeedback.innerHTML = `
        <strong>Brief prepared for ${fname || 'you'}.</strong> We respond to all inquiries within 24 business hours (Mon–Fri, 9:00 AM – 6:00 PM CST).
        <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;">
          <a class="btn btn-primary" href="mailto:info@tworootsconsulting.com?subject=${subject}&body=${body}">Send via Email Client</a>
          <a class="btn btn-ghost" href="client-intake.html">Complete Full Intake Form</a>
        </div>
      `;
      formFeedback.classList.add('visible');
    });
  }

  /* 8. Client Intake Form Handler (on client-intake.html) */
  const intakeForm = document.getElementById('intakeForm');
  if (intakeForm) {
    intakeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(intakeForm);
      const lines = [];
      for (const [k, v] of data.entries()) {
        if (String(v).trim()) lines.push(`${k}: ${v}`);
      }
      const company = data.get('Company Name') || 'New Client';
      const subject = encodeURIComponent(`New Client Intake — ${company}`);
      const body = encodeURIComponent(lines.join('\n'));
      window.location.href = `mailto:info@tworootsconsulting.com?subject=${subject}&body=${body}`;
    });
  }
})();
