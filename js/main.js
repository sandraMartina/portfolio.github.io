document.addEventListener("DOMContentLoaded", () => {
  // 1. Project Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      projectItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          item.classList.remove("d-none");
        } else {
          item.classList.add("d-none");
        }
      });
    });
  });

  // 2. Bilingual ES / EN Switcher
  const translations = {
    en: {
      nav_profile: "Profile",
      nav_skills: "Skills",
      nav_projects: "Projects",
      nav_contact: "Contact",
      hero_badge: "Immediate availability · Valid work permit in Spain · English B2",
      hero_subtitle: "Junior IT Technician (<strong>ASIR</strong>) · <strong>Azure AZ-900</strong> Certified · Cybersecurity (300 h) · Web Dev (570 h)",
      btn_projects: "View Projects",
      btn_contact: "Contact Me",
      summary_title: "Quick Summary",
      sum_1: "ASIR IT Systems Diploma + 4.5 mo IT/Web internships",
      sum_2: "Remote IT support, backups & server tasks",
      sum_3: "HTML5, CSS3, JS, Bootstrap, GitHub & Vercel",
      sum_4: "Relocation ready: Asturias, Madrid & across Spain",
      profile_title: "About Me",
      profile_p1: "I am an <strong>IT Systems &amp; Network Administrator (ASIR)</strong> with additional training in <strong>Cybersecurity (300 h)</strong> and an official certification in <strong>Web Development &amp; Publishing (570 h)</strong>.",
      profile_p2: "I have hands-on experience in <strong>remote IT support, backups, basic Windows Server administration</strong>, and team web maintenance using <strong>Git, GitHub, and Vercel deployment</strong>. Having worked 3 years in London, I communicate fluently in English (B2).",
      certs_title: "Key Certifications",
      skills_title: "Technical Skills",
      sk1_title: "Systems &amp; Support",
      sk1_desc: "Windows Server, Linux, remote support, user &amp; permission management, backups &amp; recovery, VMware, VirtualBox.",
      sk2_title: "Networks &amp; Security",
      sk2_desc: "TCP/IP, DHCP, DNS, SNMP, Wireshark, Nmap, hardening, NIST framework, vulnerability analysis, SQLi/XSS (lab).",
      sk3_title: "Web Development",
      sk3_desc: "HTML5, CSS3, JavaScript, Bootstrap, responsive design, Git, GitHub, Vercel deployment &amp; web maintenance.",
      sk4_title: "Cloud &amp; Data",
      sk4_desc: "Microsoft Azure (AZ-900), AWS EC2 (basic), MySQL, SQL Server.",
      projects_title: "Projects &amp; Hands-on Experience",
      filter_all: "All",
      filter_sys: "Systems &amp; Security",
      filter_web: "Web Dev",
      p1_title: "Sofitar Corporate Website",
      p1_desc: "Collaborative 4-person build using HTML5, CSS3, JavaScript &amp; Bootstrap. Version control via Git/GitHub, responsive layout &amp; QA testing.",
      p2_title: "Cybersecurity Portfolio",
      p2_desc: "Hands-on documentation covering hardening, vulnerability analysis, SQL, NIST framework &amp; incident response playbooks (phishing &amp; traffic analysis).",
      p3_title: "IT Support &amp; Systems Runbook Lab",
      p3_desc: "Real-world L1/L2 troubleshooting runbooks: DNS/network diagnostics, Windows/Linux permissions, 3-2-1 backup checks &amp; post-deploy web errors.",
      p3_btn: "Open Technical Guide",
      p4_title: "Tech Portfolio &amp; CI/CD",
      p4_desc: "Bilingual (ES/EN) responsive portfolio built from scratch with HTML5, CSS3, JavaScript &amp; Bootstrap 5, with continuous deployment from GitHub to Vercel.",
      contact_title: "Contact",
      contact_desc: "Available immediately for <strong>Junior IT Support / Systems</strong> or <strong>Junior Frontend Web</strong> roles (Asturias, Madrid or remote).",
      btn_gmail: "Email via Gmail",
      btn_outlook: "Email via Outlook",
      btn_copy_email: "Copy: sandrateletor7@gmail.com",
      btn_mailto: "Open default mail app"
    }
  };

  const elements = document.querySelectorAll("[data-i18n]");
  const originalEs = {};
  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    originalEs[key] = el.innerHTML;
  });

  let currentLang = "es";
  const langToggle = document.getElementById("langToggle");

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "es" ? "en" : "es";
      document.documentElement.lang = currentLang;

      elements.forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (currentLang === "en" && translations.en[key]) {
          el.innerHTML = translations.en[key];
        } else if (currentLang === "es" && originalEs[key]) {
          el.innerHTML = originalEs[key];
        }
      });
    });
  }

  // 3. Copy Email to Clipboard
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyText = document.getElementById("copyEmailText");

  if (copyBtn && copyText) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("sandrateletor7@gmail.com");
        copyText.textContent = currentLang === "en" ? "Email copied!" : "¡Email copiado!";
        copyBtn.classList.remove("btn-outline-dark");
        copyBtn.classList.add("btn-success");

        setTimeout(() => {
          copyText.textContent =
            currentLang === "en"
              ? translations.en.btn_copy_email
              : originalEs.btn_copy_email;
          copyBtn.classList.remove("btn-success");
          copyBtn.classList.add("btn-outline-dark");
        }, 2000);
      } catch (err) {
        alert("sandrateletor7@gmail.com");
      }
    });
  }
});