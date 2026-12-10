(function () {
  const APPS_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbycDStLkwi6FpPEO3TyvPNIgagxBamVwzBaPc2Q0wGOvXhV7SBHWW6BwDsfxTHhokZpZg/exec";

  const state = {
    lang: "en",
    step: 1,
    purpose: "", // 'computer' | 'coaching' | 'support'
    fullName: "",
    mobile: "",
    email: "",
    // Computer Enquiry
    compFatherName: "",
    compQualification: "",
    prevKnowledge: "",
    compCourses: [],
    compObjective: "",
    compReferral: "",
    compVisit: "Today",
    compVisitDate: "",
    compOnlineReason: "",
    // Coaching Enquiry (Class 1-9)
    coachFatherName: "",
    coachSchool: "",
    coachClass: "",
    coachBoard: "BSEB (Bihar Board)",
    coachSubjects: ["All Subjects"],
    coachReferral: "",
    coachVisit: "Today",
    coachVisitDate: "",
    coachOnlineReason: "",
    // Support & Complaint
    supportMode: "Support Request",
    rollNo: "",
    currentCourse: "",
    currentBatch: "",
    currentTime: "",
    supportTopic: "",
    supportIssue: "",
    urgency: "Normal",
    lastTicketText: "",
  };

  const i18n = {
    en: {
      langBtn: "Hinglish",
      headerTitle: "Admission Enquiry & Student Support Form",
      headerSubtitle:
        "Computer & Typing Classes, School Coaching (Classes 1–9), and Existing Student Support — Complete in 3 Simple Steps",
      introEyebrow: "About The Centre",
      introTitle: "Practical Digital Skills & Focused Academic Guidance",
      introBadge: "Choose, Learn, Succeed",
      introLocationTag: "Tarsarai, Darbhanga",
      introDesc:
        "Welcome to New Horizons Computer Learning Centre Darbhanga (Branch - Tarsarai). We combine hands-on computer and typing training with structured Class 1 to 9 school coaching—supported by personal counselling and dedicated help for every enrolled student.",
      aboutCard1Title: "Hands-On Lab & Typing Practice",
      aboutCard1Desc: "Guided practical sessions for job skills & typing tests.",
      aboutCard2Title: "In-Centre Batch Allotment",
      aboutCard2Desc:
        "Timings are assigned after personal counselling at Tarsarai.",
      aboutCard3Title: "Dedicated Student Helpdesk",
      aboutCard3Desc:
        "Fast branch assistance for fees, batches, lab & certificates.",
      step1: "1. Category & Contact Info",
      step2: "2. Application Details",
      step3: "3. Review & Submit",
      lblPurpose: "Select Request Category",
      purposeCompTitle: "Computer & Typing Admission Enquiry",
      purposeCompDesc:
        "Courses include DCA, ADCA, MS Office, Advanced Excel, Tally Prime, MS Access, Web Design, Programming, and Hindi & English Typing.",
      purposeCoachTitle: "School Coaching Enquiry (Classes 1 to 9)",
      purposeCoachDesc:
        "Comprehensive academic coaching for Classes 1 to 9 across BSEB, CBSE, ICSE, and other boards.",
      purposeSupportTitle: "Existing Student Support & Complaint",
      purposeSupportDesc:
        "Fee or receipt queries, batch timing requests, Typing Master, lab issues, certificates, or formal complaints.",
      lblFullName: "Student's Full Name",
      lblMobile: "Mobile / WhatsApp Number",
      lblEmail: "Email Address",
      btnNext: "Continue",
      btnBack: "Back",
      btnReview: "Review & Submit",
      compBannerTitle: "Visit NHCLC Tarsarai for Admission & Demo:",
      compBannerDesc:
        "We welcome you to visit our centre for personal counselling, a course overview, and batch timing allotment.",
      lblCompFather: "Father's Name",
      lblCompQual: "Highest Educational Qualification",
      compQualDefault: "Select qualification",
      lblPrevKnowledge: "Previous Computer Knowledge",
      lblCompCourses: "Interested Computer / Typing Course(s)",
      lblCompCoursesHint: "Select one or more courses of interest.",
      lblCompObjective: "Primary Learning Objective",
      lblCompReferral: "How Did You Hear About NHCLC?",
      lblCompVisit: "Preferred Institute Visit Schedule",
      lblCompVisitNote:
        "Note: Batch timings are finalized and allotted by the institute during your visit.",
      lblCompVisitDate: "Select Preferred Visit Date",
      lblCompOnlineReason: "If Unable to Visit — Reason (Optional)",
      coachBannerTitle: "School Coaching for Classes 1 to 9 (All Boards):",
      coachBannerDesc:
        "Please visit NHCLC Tarsarai along with your parent or guardian for syllabus guidance and batch allotment.",
      lblCoachFather: "Father's / Guardian's Name",
      lblCoachSchool: "Current School Name",
      lblCoachClass: "Student Class (Classes 1 to 9)",
      lblCoachBoard: "School Education Board",
      lblCoachSubjects: "Required Subject(s)",
      lblCoachSubjectsHint: "Choose 'All Subjects' or select specific subjects.",
      lblCoachReferral: "How Did You Hear About NHCLC?",
      lblCoachVisit: "Preferred Institute Visit Schedule",
      lblCoachVisitNote:
        "Note: Coaching batch timings are assigned by the institute.",
      lblCoachVisitDate: "Select Preferred Visit Date",
      lblCoachOnlineReason: "If Unable to Visit — Reason (Optional)",
      lblSupportMode: "Request Type",
      lblRollNo: "Student Roll Number",
      lblCurrentCourse: "Enrolled Course / Class",
      currentCourseDefault: "Select course or class",
      lblCurrentBatch: "Current Batch Name",
      lblCurrentTime: "Allotted Batch Timing",
      lblSupportTopic: "Support / Complaint Category",
      lblSupportIssue: "Describe Your Concern or Request",
      lblUrgency: "Priority Level",
      reviewHeading: "Review Your Details",
      reviewSubheading:
        "Please verify all entered information carefully before submitting.",
      btnEdit: "Edit Details",
      btnSubmit: "Submit Request",
      btnSubmitting: "Submitting...",
      successTitle: "Request Submitted Successfully",
      btnCopy: "Copy Summary",
      btnCopied: "Copied!",
      btnAnother: "Submit Another Request",
      errPurpose: "Please select a request category before continuing.",
      errFullName: "Please enter the student's full name.",
      errMobile: "Please enter a valid 10-digit Indian mobile number.",
      errCompFather: "Please enter Father's Name.",
      errCompQual: "Please select your qualification.",
      errPrevKnowledge: "Please select your previous computer knowledge.",
      errCompCourses: "Please select at least one course.",
      errCompObjective: "Please select your primary learning objective.",
      errReferral: "Please select how you heard about NHCLC.",
      errVisitDate: "Please select your preferred visit date.",
      errCoachFather: "Please enter Father's / Guardian's Name.",
      errCoachClass: "Please select a class (Classes 1 to 9).",
      errCoachSubjects: "Please select at least one subject.",
      errRollNo: "Please enter a valid 7-digit numeric Roll Number.",
      errCurrentCourse: "Please select your enrolled Course or Class.",
      errCurrentBatch: "Please enter your current Batch Name.",
      errCurrentTime: "Please enter your allotted Batch Timing.",
      errSupportTopic: "Please select a Support / Complaint category.",
      errSupportIssue: "Please describe your concern or request.",
      errSubmitFailed:
        "Could not submit your request. Please check your internet connection and try again.",
      phFullName: "Enter student's full name",
      phMobile: "10-digit mobile number",
      phEmail: "name@example.com",
      phCompFather: "Enter father's full name",
      phCompOnlineReason: "e.g., Currently out of station",
      phCoachFather: "Enter father's or guardian's name",
      phCoachSchool: "Enter current school name",
      phCoachOnlineReason: "e.g., Guardian is unavailable this week",
      phRollNo: "Enter 7-digit Roll No.",
      phCurrentBatch: "e.g., Batch A / Morning",
      phCurrentTime: "e.g., 8:00 AM – 9:00 AM",
      phSupportIssue: "Describe your concern or request clearly...",
      succCompOnline:
        "Your online admission enquiry has been recorded. Our NHCLC Tarsarai team will contact you shortly.",
      succCompVisit:
        "Thank you! We look forward to welcoming you at NHCLC Tarsarai for counselling and batch allotment.",
      succCoachOnline:
        "Your coaching enquiry has been recorded. Our NHCLC Tarsarai team will contact you shortly.",
      succCoachVisit:
        "Thank you! Please visit NHCLC Tarsarai with your guardian on your selected day for batch allotment.",
      succSupport:
        "Your support / complaint ticket has been registered. Our NHCLC Tarsarai team will review and resolve it promptly.",
    },
    hi: {
      langBtn: "English",
      headerTitle: "Admission Enquiry aur Student Support Form",
      headerSubtitle:
        "Computer & Typing Classes, School Coaching (Class 1 se 9), aur Existing Student Support — 3 aasaan steps mein poora karein",
      introEyebrow: "Centre ka Parichay",
      introTitle:
        "Practical Computer Shiksha aur Majboot Academic Margdarshan",
      introBadge: "Choose, Learn, Succeed",
      introLocationTag: "Tarsarai, Darbhanga",
      introDesc:
        "New Horizons Computer Learning Centre Darbhanga (Branch - Tarsarai) mein aapka swagat hai. Yahan practical computer aur typing training ke saath Class 1 se 9 ki school coaching di jaati hai—aur har student ko vyaktigat margdarshan wa turant sahayata milti hai.",
      aboutCard1Title: "Practical Lab aur Typing Abhyas",
      aboutCard1Desc:
        "Job skills aur typing exams ke liye niyamit practical training.",
      aboutCard2Title: "Centre Par Batch Allotment",
      aboutCard2Desc:
        "Tarsarai centre par counselling ke baad uchit batch time milta hai.",
      aboutCard3Title: "Vishesh Student Helpdesk",
      aboutCard3Desc:
        "Fee, batch timing, lab aur certificate ke liye seedhi branch sahayata.",
      step1: "1. Category aur Jankari",
      step2: "2. Poori Details",
      step3: "3. Jaanch aur Submit",
      lblPurpose: "Kripya Apni Aavashyakta ke Anusar Category Chunein",
      purposeCompTitle: "Computer aur Typing Admission Enquiry",
      purposeCompDesc:
        "Courses: DCA, ADCA, MS Office, Advanced Excel, Tally Prime, MS Access, Web Design, Coding, aur Hindi & English Typing.",
      purposeCoachTitle: "School Coaching Enquiry (Class 1 se 9)",
      purposeCoachDesc:
        "BSEB, CBSE, ICSE aur sabhi boards ke Class 1 se 9 ke students ke liye vishesh coaching.",
      purposeSupportTitle: "Student Support aur Shikayat (Existing Students)",
      purposeSupportDesc:
        "Fee raseed, batch timing samasya, Typing Master, computer lab, certificate, ya anya shikayat ke liye.",
      lblFullName: "Student ka Poora Naam",
      lblMobile: "Mobile / WhatsApp Number",
      lblEmail: "Email Address",
      btnNext: "Aage Badhein",
      btnBack: "Wapas Jaayein",
      btnReview: "Review aur Submit Karein",
      compBannerTitle: "Admission aur Demo ke liye NHCLC Tarsarai Padharein:",
      compBannerDesc:
        "Uchit margdarshan, course jankari aur batch timing allotment ke liye kripya hamare centre par visit karein.",
      lblCompFather: "Pita ka Naam",
      lblCompQual: "Shikshan Yogyata (Qualification)",
      compQualDefault: "Qualification chunein",
      lblPrevKnowledge: "Computer ka Poorv Gyan (Previous Knowledge)",
      lblCompCourses: "Ichhuk Computer / Typing Course(s)",
      lblCompCoursesHint: "Ek ya ek se adhik courses chunein.",
      lblCompObjective: "Course Karne ka Mukhya Uddeshya",
      lblCompReferral: "Aapko NHCLC ke Baare Mein Kaise Pata Chala?",
      lblCompVisit: "Institute Visit Karne ki Yojana",
      lblCompVisitNote:
        "Note: Batch timing aapke institute visit ke dauran centre dwara tay aur allot ki jaati hai.",
      lblCompVisitDate: "Visit ki Tareekh Chunein",
      lblCompOnlineReason:
        "Yadi Visit Karna Sambhav Na Ho — Kaaran Likhein (Optional)",
      coachBannerTitle: "Class 1 se 9 School Coaching (Sabhi Boards):",
      coachBannerDesc:
        "Syllabus ki jankari aur batch allotment ke liye kripya apne guardian ke saath NHCLC Tarsarai padharein.",
      lblCoachFather: "Pita / Abhibhavak (Guardian) ka Naam",
      lblCoachSchool: "Vartaman School ka Naam",
      lblCoachClass: "Student ki Class (Class 1 se 9)",
      lblCoachBoard: "School Education Board",
      lblCoachSubjects: "Aavashyak Vishay (Subjects)",
      lblCoachSubjectsHint:
        "'All Subjects' chunein ya apni pasand ke vishay select karein.",
      lblCoachReferral: "Aapko NHCLC ke Baare Mein Kaise Pata Chala?",
      lblCoachVisit: "Institute Visit Karne ki Yojana",
      lblCoachVisitNote:
        "Note: Coaching batch timing institute dwara tay aur allot ki jaati hai.",
      lblCoachVisitDate: "Visit ki Tareekh Chunein",
      lblCoachOnlineReason:
        "Yadi Visit Karna Sambhav Na Ho — Kaaran Likhein (Optional)",
      lblSupportMode: "Request ka Prakaar",
      lblRollNo: "Student Roll Number",
      lblCurrentCourse: "Vartaman Course / Class",
      currentCourseDefault: "Course ya class chunein",
      lblCurrentBatch: "Vartaman Batch ka Naam",
      lblCurrentTime: "Allotted Batch Time",
      lblSupportTopic: "Samasya / Shikayat ki Category",
      lblSupportIssue: "Apni Samasya ya Request Vistaar se Likhein",
      lblUrgency: "Prathmikta (Urgency)",
      reviewHeading: "Apni Details ki Jaanch Karein",
      reviewSubheading:
        "Submit karne se pehle darj ki gayi sabhi jankari dhyan se dekh lein.",
      btnEdit: "Details Sudharein",
      btnSubmit: "Request Submit Karein",
      btnSubmitting: "Submit ho raha hai...",
      successTitle: "Aapki Request Submit Ho Gayi Hai",
      btnCopy: "Summary Copy Karein",
      btnCopied: "Copy Ho Gaya!",
      btnAnother: "Nayi Request Submit Karein",
      errPurpose: "Kripya aage badhne se pehle ek category chunein.",
      errFullName: "Kripya student ka poora naam darj karein.",
      errMobile: "Kripya 10-digit ka sahi mobile number darj karein.",
      errCompFather: "Kripya pita ka naam darj karein.",
      errCompQual: "Kripya apni qualification chunein.",
      errPrevKnowledge: "Kripya computer ke poorv gyan ka vikalp chunein.",
      errCompCourses: "Kripya kam se kam ek course chunein.",
      errCompObjective: "Kripya course karne ka uddeshya chunein.",
      errReferral: "Kripya batayein ki aapko NHCLC ki jankari kaise mili.",
      errVisitDate: "Kripya apni visit ki tareekh chunein.",
      errCoachFather: "Kripya pita ya guardian ka naam darj karein.",
      errCoachClass: "Kripya Class 1 se 9 ke beech ek class chunein.",
      errCoachSubjects: "Kripya kam se kam ek vishay (subject) chunein.",
      errRollNo: "Kripya 7-digit ka sahi Roll Number darj karein.",
      errCurrentCourse: "Kripya apna Course ya Class chunein.",
      errCurrentBatch: "Kripya apna Batch Name darj karein.",
      errCurrentTime: "Kripya apna Allotted Batch Time darj karein.",
      errSupportTopic: "Kripya samasya ya shikayat ki category chunein.",
      errSupportIssue: "Kripya apni samasya ya request ka vivaran likhein.",
      errSubmitFailed:
        "Submit karne mein samasya aayi. Kripya internet check karke dobara koshish karein.",
      phFullName: "Student ka poora naam darj karein",
      phMobile: "10-digit mobile number darj karein",
      phEmail: "name@example.com",
      phCompFather: "Pita ka poora naam darj karein",
      phCompOnlineReason: "Jaise: Abhi shahar se bahar hoon",
      phCoachFather: "Pita ya guardian ka naam darj karein",
      phCoachSchool: "Vartaman school ka naam darj karein",
      phCoachOnlineReason: "Jaise: Guardian is saptah shahar mein nahi hain",
      phRollNo: "7-digit ka Roll Number darj karein",
      phCurrentBatch: "Jaise: Batch A / Morning",
      phCurrentTime: "Jaise: 8:00 AM – 9:00 AM",
      phSupportIssue: "Apni samasya ya request vistaar se likhein...",
      succCompOnline:
        "Aapki online admission enquiry darj ho gayi hai. Hamari NHCLC Tarsarai team shighra hi aapse sampark karegi.",
      succCompVisit:
        "Dhanyavaad! Counselling aur batch allotment ke liye hamari NHCLC Tarsarai team aapka swagat karti hai.",
      succCoachOnline:
        "Aapki coaching enquiry darj ho gayi hai. Hamari NHCLC Tarsarai team shighra hi aapse sampark karegi.",
      succCoachVisit:
        "Dhanyavaad! Batch allotment ke liye kripya chuni gayi tareekh par apne guardian ke saath NHCLC Tarsarai padharein.",
      succSupport:
        "Aapka support / complaint ticket darj ho gaya hai. Hamari NHCLC Tarsarai team is par shighra karyavahi karegi.",
    },
  };

  const PREV_KNOWLEDGE = [
    "None (Beginner)",
    "Basic (Typing / Paint)",
    "Intermediate (MS Office)",
    "Advanced",
  ];

  const COMP_COURSES = [
    { name: "DCA / ADCA", tag: "Diploma", icon: "award" },
    {
      name: "MS Office & Advanced Excel",
      tag: "Office",
      icon: "file-spreadsheet",
    },
    { name: "Tally Prime", tag: "Accounting", icon: "calculator" },
    { name: "Hindi & English Typing", tag: "Typing", icon: "keyboard" },
    { name: "MS Access", tag: "Database", icon: "database" },
    { name: "Web Design (HTML, CSS, JS)", tag: "Web", icon: "code-2" },
    {
      name: "Programming (C++, Java, SQL/DBMS)",
      tag: "Coding",
      icon: "cpu",
    },
    {
      name: "Unsure — Need Counselling at Centre",
      tag: "Counselling",
      icon: "compass",
    },
  ];

  const OBJECTIVES = [
    "Job / Career",
    "Government Exam / Typing Test",
    "School / College Study",
    "Business / Accounting",
    "Personal Skill Development",
  ];

  const REFERRALS = [
    "Referred by Friend or Student",
    "Banner / Poster",
    "Google / Social Media",
    "Direct Walk-in / Local Resident",
    "Other",
  ];

  const RARE_VISIT_OPTION = "Unable to Visit (Online Enquiry)";
  const VISIT_OPTIONS = [
    "Today",
    "Tomorrow",
    "This Week",
    "Choose Specific Date",
    RARE_VISIT_OPTION,
  ];

  const COACHING_CLASSES = [
    "Class 1",
    "Class 2",
    "Class 3",
    "Class 4",
    "Class 5",
    "Class 6",
    "Class 7",
    "Class 8",
    "Class 9",
  ];
  const COACHING_BOARDS = [
    "BSEB (Bihar Board)",
    "CBSE",
    "ICSE",
    "Other Board",
  ];
  const COACHING_SUBJECTS = [
    "All Subjects",
    "Maths",
    "Science",
    "English",
    "Hindi",
    "Social Science",
  ];

  const SUPPORT_MODES = ["Support Request", "Complaint / Issue"];
  const URGENCIES = ["Normal", "Urgent"];

  const SUPPORT_TOPICS = [
    { name: "Fee / Receipt / Payment Query", icon: "indian-rupee" },
    { name: "Batch Time Change / Issue", icon: "clock" },
    { name: "Typing Master / Roll No. Issue", icon: "keyboard" },
    { name: "Computer / Lab / Software Problem", icon: "monitor-off" },
    { name: "Teacher / Class Doubt / Syllabus", icon: "book-open-check" },
    { name: "Exam / Certificate Issue", icon: "award" },
    {
      name: "Facility / Discipline / Other Complaint",
      icon: "message-square-warning",
    },
  ];

  const el = (id) => document.getElementById(id);

  function showToast(msg) {
    el("toastText").textContent = msg;
    el("toastAlert").classList.remove("hidden");
    el("toastAlert").scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }

  function hideToast() {
    el("toastAlert").classList.add("hidden");
  }

  function updateProgress() {
    const bar = el("progressBar");
    const s1 = el("stepLabel1");
    const s2 = el("stepLabel2");
    const s3 = el("stepLabel3");
    [s1, s2, s3].forEach((x) =>
      x.classList.remove("text-white", "font-semibold"),
    );
    if (state.step === 1) {
      bar.style.width = "33.33%";
      s1.classList.add("text-white", "font-semibold");
    } else if (state.step === 2) {
      bar.style.width = "66.66%";
      s2.classList.add("text-white", "font-semibold");
    } else {
      bar.style.width = "100%";
      s3.classList.add("text-white", "font-semibold");
    }
  }

  function showStep(stepNum) {
    hideToast();
    state.step = stepNum;
    [
      "step1",
      "step2Computer",
      "step2Coaching",
      "step2Support",
      "step3Review",
      "stepSuccess",
    ].forEach((id) => el(id).classList.add("hidden"));
    el("progressContainer").classList.remove("hidden");

    if (stepNum === 1) el("step1").classList.remove("hidden");
    if (stepNum === 2) {
      if (state.purpose === "computer")
        el("step2Computer").classList.remove("hidden");
      else if (state.purpose === "coaching")
        el("step2Coaching").classList.remove("hidden");
      else el("step2Support").classList.remove("hidden");
    }
    if (stepNum === 3) {
      renderReview();
      el("step3Review").classList.remove("hidden");
    }
    if (stepNum === 4) {
      el("progressContainer").classList.add("hidden");
      el("stepSuccess").classList.remove("hidden");
    }
    updateProgress();
    if (window.lucide) window.lucide.createIcons();
  }

  function renderPurposeCards() {
    document.querySelectorAll(".purpose-card").forEach((btn) => {
      const p = btn.dataset.purpose;
      const active = state.purpose === p;
      btn.classList.remove(
        "border-[#15459b]",
        "bg-[#eff6ff]",
        "ring-1",
        "ring-[#15459b]",
        "border-[#b45309]",
        "bg-[#fffbeb]",
        "ring-[#b45309]",
        "border-[#0f766e]",
        "bg-[#f0fdfa]",
        "ring-[#0f766e]",
        "border-slate-200",
        "bg-white",
      );
      if (active && p === "computer")
        btn.classList.add(
          "border-[#15459b]",
          "bg-[#eff6ff]",
          "ring-1",
          "ring-[#15459b]",
        );
      else if (active && p === "coaching")
        btn.classList.add(
          "border-[#b45309]",
          "bg-[#fffbeb]",
          "ring-1",
          "ring-[#b45309]",
        );
      else if (active && p === "support")
        btn.classList.add(
          "border-[#0f766e]",
          "bg-[#f0fdfa]",
          "ring-1",
          "ring-[#0f766e]",
        );
      else btn.classList.add("border-slate-200", "bg-white");
    });
  }

  function renderPills(
    containerId,
    items,
    selectedValue,
    onSelect,
    activeClass = "bg-[#15459b] text-white border-[#15459b]",
  ) {
    const box = el(containerId);
    box.innerHTML = "";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = selectedValue === item;
      btn.className = isSelected
        ? `px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold border transition cursor-pointer shadow-sm ${activeClass}`
        : "px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition cursor-pointer";
      btn.textContent = item;
      btn.addEventListener("click", () => {
        onSelect(item);
        renderPills(containerId, items, item, onSelect, activeClass);
      });
      box.appendChild(btn);
    });
  }

  function renderMultiPills(
    containerId,
    items,
    getSelected,
    onToggle,
    activeClass = "bg-[#b45309] text-white border-[#b45309]",
  ) {
    const box = el(containerId);
    box.innerHTML = "";
    const selectedArray = getSelected();
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = selectedArray.includes(item);
      btn.className = isSelected
        ? `px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold border transition cursor-pointer shadow-sm ${activeClass}`
        : "px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition cursor-pointer";
      btn.textContent = item;
      btn.addEventListener("click", () => {
        onToggle(item);
        renderMultiPills(containerId, items, getSelected, onToggle, activeClass);
      });
      box.appendChild(btn);
    });
  }

  function renderCompCourses() {
    const grid = el("compCoursesGrid");
    grid.innerHTML = "";
    COMP_COURSES.forEach((c) => {
      const active = state.compCourses.includes(c.name);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = active
        ? "option-card flex items-center justify-between gap-2.5 p-3 min-h-[54px] rounded-lg border border-[#15459b] ring-1 ring-[#15459b] bg-[#eff6ff] text-left cursor-pointer"
        : "option-card flex items-center justify-between gap-2.5 p-3 min-h-[54px] rounded-lg border border-slate-200 bg-white hover:border-[#15459b]/40 text-left cursor-pointer";
      btn.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-8 h-8 rounded-md ${active ? "bg-[#15459b] text-white" : "bg-slate-100 text-slate-600"} flex items-center justify-center shrink-0">
          <i data-lucide="${c.icon}" class="w-4 h-4"></i>
        </div>
        <div class="min-w-0">
          <div class="text-xs font-semibold text-slate-900 leading-snug">${c.name}</div>
          <div class="text-[11px] text-slate-500">${c.tag}</div>
        </div>
      </div>
      <i data-lucide="${active ? "check-circle-2" : "circle"}" class="w-4 h-4 shrink-0 ${active ? "text-[#15459b]" : "text-slate-300"}"></i>
    `;
      btn.addEventListener("click", () => {
        if (active)
          state.compCourses = state.compCourses.filter((x) => x !== c.name);
        else state.compCourses.push(c.name);
        renderCompCourses();
      });
      grid.appendChild(btn);
    });
    if (window.lucide) window.lucide.createIcons();
  }

  function renderSupportTopics() {
    const grid = el("supportTopicGrid");
    grid.innerHTML = "";
    SUPPORT_TOPICS.forEach((t) => {
      const active = state.supportTopic === t.name;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = active
        ? "option-card flex items-center justify-between gap-2.5 p-3 min-h-[52px] rounded-lg border border-[#0f766e] ring-1 ring-[#0f766e] bg-[#f0fdfa] text-left cursor-pointer"
        : "option-card flex items-center justify-between gap-2.5 p-3 min-h-[52px] rounded-lg border border-slate-200 bg-white hover:border-[#0f766e]/40 text-left cursor-pointer";
      btn.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-8 h-8 rounded-md ${active ? "bg-[#0f766e] text-white" : "bg-slate-100 text-slate-600"} flex items-center justify-center shrink-0">
          <i data-lucide="${t.icon}" class="w-4 h-4"></i>
        </div>
        <div class="text-xs font-semibold text-slate-900 leading-snug">${t.name}</div>
      </div>
      <i data-lucide="${active ? "check-circle-2" : "circle"}" class="w-4 h-4 shrink-0 ${active ? "text-[#0f766e]" : "text-slate-300"}"></i>
    `;
      btn.addEventListener("click", () => {
        state.supportTopic = t.name;
        renderSupportTopics();
      });
      grid.appendChild(btn);
    });
    if (window.lucide) window.lucide.createIcons();
  }

  function applyLanguage() {
    const t = i18n[state.lang];
    const req = '<span class="text-rose-600">*</span>';
    const opt =
      '<span class="text-xs font-normal text-slate-400">(Optional)</span>';
    el("langToggleLabel").textContent = t.langBtn;
    el("headerTitle").textContent = t.headerTitle;
    el("headerSubtitle").textContent = t.headerSubtitle;
    el("introEyebrow").textContent = t.introEyebrow;
    el("introTitle").textContent = t.introTitle;
    el("introBadge").textContent = t.introBadge;
    el("introLocationTag").textContent = t.introLocationTag;
    el("introDesc").textContent = t.introDesc;
    el("aboutCard1Title").textContent = t.aboutCard1Title;
    el("aboutCard1Desc").textContent = t.aboutCard1Desc;
    el("aboutCard2Title").textContent = t.aboutCard2Title;
    el("aboutCard2Desc").textContent = t.aboutCard2Desc;
    el("aboutCard3Title").textContent = t.aboutCard3Title;
    el("aboutCard3Desc").textContent = t.aboutCard3Desc;
    el("stepLabel1").textContent = t.step1;
    el("stepLabel2").textContent = t.step2;
    el("stepLabel3").textContent = t.step3;
    el("lblPurpose").innerHTML = `${t.lblPurpose} ${req}`;
    el("purposeCompTitle").textContent = t.purposeCompTitle;
    el("purposeCompDesc").textContent = t.purposeCompDesc;
    el("purposeCoachTitle").textContent = t.purposeCoachTitle;
    el("purposeCoachDesc").textContent = t.purposeCoachDesc;
    el("purposeSupportTitle").textContent = t.purposeSupportTitle;
    el("purposeSupportDesc").textContent = t.purposeSupportDesc;
    el("lblFullName").innerHTML = `${t.lblFullName} ${req}`;
    el("lblMobile").innerHTML = `${t.lblMobile} ${req}`;
    el("lblEmail").innerHTML = `${t.lblEmail} ${opt}`;
    el("btnNextText").textContent = t.btnNext;
    document
      .querySelectorAll(".btnBackText")
      .forEach((x) => (x.textContent = t.btnBack));
    document
      .querySelectorAll(".btnReviewText")
      .forEach((x) => (x.textContent = t.btnReview));

    // Step 2A: Computer
    el("compBannerTitle").textContent = t.compBannerTitle;
    el("compBannerDesc").textContent = t.compBannerDesc;
    el("lblCompFather").innerHTML = `${t.lblCompFather} ${req}`;
    el("lblCompQual").innerHTML = `${t.lblCompQual} ${req}`;
    el("compQualDefaultOpt").textContent = t.compQualDefault;
    el("lblPrevKnowledge").innerHTML = `${t.lblPrevKnowledge} ${req}`;
    el("lblCompCourses").innerHTML = `${t.lblCompCourses} ${req}`;
    el("lblCompCoursesHint").textContent = t.lblCompCoursesHint;
    el("lblCompObjective").innerHTML = `${t.lblCompObjective} ${req}`;
    el("lblCompReferral").innerHTML = `${t.lblCompReferral} ${req}`;
    el("lblCompVisit").innerHTML = `${t.lblCompVisit} ${req}`;
    el("lblCompVisitNote").textContent = t.lblCompVisitNote;
    el("lblCompVisitDate").textContent = t.lblCompVisitDate;
    el("lblCompOnlineReason").textContent = t.lblCompOnlineReason;

    // Step 2B: Coaching
    el("coachBannerTitle").textContent = t.coachBannerTitle;
    el("coachBannerDesc").textContent = t.coachBannerDesc;
    el("lblCoachFather").innerHTML = `${t.lblCoachFather} ${req}`;
    el("lblCoachSchool").innerHTML = `${t.lblCoachSchool} ${opt}`;
    el("lblCoachClass").innerHTML = `${t.lblCoachClass} ${req}`;
    el("lblCoachBoard").innerHTML = `${t.lblCoachBoard} ${req}`;
    el("lblCoachSubjects").innerHTML = `${t.lblCoachSubjects} ${req}`;
    el("lblCoachSubjectsHint").textContent = t.lblCoachSubjectsHint;
    el("lblCoachReferral").innerHTML = `${t.lblCoachReferral} ${req}`;
    el("lblCoachVisit").innerHTML = `${t.lblCoachVisit} ${req}`;
    el("lblCoachVisitNote").textContent = t.lblCoachVisitNote;
    el("lblCoachVisitDate").textContent = t.lblCoachVisitDate;
    el("lblCoachOnlineReason").textContent = t.lblCoachOnlineReason;

    // Step 2C: Support
    el("lblSupportMode").innerHTML = `${t.lblSupportMode} ${req}`;
    el("lblRollNo").innerHTML = `${t.lblRollNo} ${req}`;
    el("lblCurrentCourse").innerHTML = `${t.lblCurrentCourse} ${req}`;
    el("currentCourseDefaultOpt").textContent = t.currentCourseDefault;
    el("lblCurrentBatch").innerHTML = `${t.lblCurrentBatch} ${req}`;
    el("lblCurrentTime").innerHTML = `${t.lblCurrentTime} ${req}`;
    el("lblSupportTopic").innerHTML = `${t.lblSupportTopic} ${req}`;
    el("lblSupportIssue").innerHTML = `${t.lblSupportIssue} ${req}`;
    el("lblUrgency").textContent = t.lblUrgency;

    // Placeholders
    el("fullName").placeholder = t.phFullName;
    el("mobileNumber").placeholder = t.phMobile;
    el("emailAddress").placeholder = t.phEmail;
    el("compFatherName").placeholder = t.phCompFather;
    el("compOnlineReason").placeholder = t.phCompOnlineReason;
    el("coachFatherName").placeholder = t.phCoachFather;
    el("coachSchool").placeholder = t.phCoachSchool;
    el("coachOnlineReason").placeholder = t.phCoachOnlineReason;
    el("rollNo").placeholder = t.phRollNo;
    el("currentBatch").placeholder = t.phCurrentBatch;
    el("currentTime").placeholder = t.phCurrentTime;
    el("supportIssue").placeholder = t.phSupportIssue;

    // Step 3 & 4
    el("reviewHeading").textContent = t.reviewHeading;
    el("reviewSubheading").textContent = t.reviewSubheading;
    el("btnEditText").textContent = t.btnEdit;
    el("btnSubmitText").textContent = t.btnSubmit;
    el("successTitle").textContent = t.successTitle;
    el("btnCopyText").textContent = t.btnCopy;
    el("btnAnotherText").textContent = t.btnAnother;
  }

  function renderReview() {
    const badge = el("reviewModeBadge");
    const rows = [
      ["Student Name", state.fullName],
      ["Mobile / WhatsApp", "+91 " + state.mobile],
    ];
    if (state.email) rows.push(["Email", state.email]);

    if (state.purpose === "computer") {
      badge.textContent = "Computer & Typing Enquiry";
      badge.className =
        "text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#eff6ff] text-[#15459b] border border-[#bfdbfe]";
      rows.push(["Father's Name", state.compFatherName]);
      rows.push(["Qualification", state.compQualification]);
      rows.push(["Previous Computer Knowledge", state.prevKnowledge]);
      rows.push(["Interested Course(s)", state.compCourses.join(", ")]);
      rows.push(["Objective", state.compObjective]);
      rows.push(["Heard About NHCLC Via", state.compReferral]);
      const visitText =
        state.compVisit === "Choose Specific Date" && state.compVisitDate
          ? `Date: ${state.compVisitDate}`
          : state.compVisit;
      rows.push(["Institute Visit Plan", visitText]);
      if (state.compOnlineReason)
        rows.push(["Online Enquiry Reason", state.compOnlineReason]);
    } else if (state.purpose === "coaching") {
      badge.textContent = "School Coaching (Class 1–9)";
      badge.className =
        "text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#fffbeb] text-[#b45309] border border-[#fde68a]";
      rows.push(["Father's / Guardian's Name", state.coachFatherName]);
      if (state.coachSchool) rows.push(["School Name", state.coachSchool]);
      rows.push(["Class & Board", `${state.coachClass} · ${state.coachBoard}`]);
      rows.push(["Subject(s) Needed", state.coachSubjects.join(", ")]);
      rows.push(["Heard About NHCLC Via", state.coachReferral]);
      const visitText =
        state.coachVisit === "Choose Specific Date" && state.coachVisitDate
          ? `Date: ${state.coachVisitDate}`
          : state.coachVisit;
      rows.push(["Institute Visit Plan", visitText]);
      if (state.coachOnlineReason)
        rows.push(["Online Enquiry Reason", state.coachOnlineReason]);
    } else {
      badge.textContent = state.supportMode;
      badge.className =
        "text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#f0fdfa] text-[#0f766e] border border-[#99f6e4]";
      rows.push(["Roll No.", state.rollNo]);
      rows.push(["Course / Class", state.currentCourse]);
      rows.push([
        "Batch & Allotted Time",
        `${state.currentBatch} (${state.currentTime})`,
      ]);
      rows.push(["Category", state.supportTopic]);
      rows.push(["Urgency", state.urgency]);
      rows.push(["Problem / Request", state.supportIssue]);
    }

    el("reviewSummaryBox").innerHTML = rows
      .map(
        ([k, v]) => `
    <div class="px-4 py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
      <span class="text-xs font-medium text-slate-500">${k}</span>
      <span class="text-xs sm:text-sm font-semibold text-slate-900 sm:text-right">${v}</span>
    </div>
  `,
      )
      .join("");
  }

  // Listeners
  document.querySelectorAll(".purpose-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.purpose = btn.dataset.purpose;
      renderPurposeCards();
      hideToast();
    });
  });

  el("mobileNumber").addEventListener("input", (e) => {
    const clean = e.target.value.replace(/\D/g, "").slice(0, 10);
    e.target.value = clean;
    state.mobile = clean;
    el("mobileValidIcon").classList.toggle(
      "hidden",
      !/^[6-9]\d{9}$/.test(clean),
    );
  });

  el("rollNo").addEventListener("input", (e) => {
    const clean = e.target.value.replace(/\D/g, "").slice(0, 7);
    e.target.value = clean;
    state.rollNo = clean;
    el("rollNoValidIcon").classList.toggle("hidden", !/^\d{7}$/.test(clean));
  });

  el("langToggleBtn").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "hi" : "en";
    applyLanguage();
  });

  el("nextToStep2Btn").addEventListener("click", () => {
    const t = i18n[state.lang];
    state.fullName = el("fullName").value.trim();
    state.mobile = el("mobileNumber").value.trim();
    state.email = el("emailAddress").value.trim();

    if (!state.purpose) return showToast(t.errPurpose);
    if (!state.fullName) return showToast(t.errFullName);
    if (!/^[6-9]\d{9}$/.test(state.mobile)) return showToast(t.errMobile);
    showStep(2);
  });

  document
    .querySelectorAll(".btnBackToStep1")
    .forEach((b) => b.addEventListener("click", () => showStep(1)));
  el("backFromReviewBtn").addEventListener("click", () => showStep(2));

  el("nextFromCompBtn").addEventListener("click", () => {
    const t = i18n[state.lang];
    state.compFatherName = el("compFatherName").value.trim();
    state.compQualification = el("compQualification").value;
    state.compVisitDate = el("compVisitDate").value;
    state.compOnlineReason = el("compOnlineReason").value.trim();

    if (!state.compFatherName) return showToast(t.errCompFather);
    if (!state.compQualification) return showToast(t.errCompQual);
    if (!state.prevKnowledge) return showToast(t.errPrevKnowledge);
    if (!state.compCourses.length) return showToast(t.errCompCourses);
    if (!state.compObjective) return showToast(t.errCompObjective);
    if (!state.compReferral) return showToast(t.errReferral);
    if (state.compVisit === "Choose Specific Date" && !state.compVisitDate)
      return showToast(t.errVisitDate);
    showStep(3);
  });

  el("nextFromCoachBtn").addEventListener("click", () => {
    const t = i18n[state.lang];
    state.coachFatherName = el("coachFatherName").value.trim();
    state.coachSchool = el("coachSchool").value.trim();
    state.coachVisitDate = el("coachVisitDate").value;
    state.coachOnlineReason = el("coachOnlineReason").value.trim();

    if (!state.coachFatherName) return showToast(t.errCoachFather);
    if (!state.coachClass) return showToast(t.errCoachClass);
    if (!state.coachSubjects.length) return showToast(t.errCoachSubjects);
    if (!state.coachReferral) return showToast(t.errReferral);
    if (state.coachVisit === "Choose Specific Date" && !state.coachVisitDate)
      return showToast(t.errVisitDate);
    showStep(3);
  });

  el("nextFromSupportBtn").addEventListener("click", () => {
    const t = i18n[state.lang];
    state.rollNo = el("rollNo").value.trim();
    state.currentCourse = el("currentCourse").value;
    state.currentBatch = el("currentBatch").value.trim();
    state.currentTime = el("currentTime").value.trim();
    state.supportIssue = el("supportIssue").value.trim();

    if (!/^\d{7}$/.test(state.rollNo)) return showToast(t.errRollNo);
    if (!state.currentCourse) return showToast(t.errCurrentCourse);
    if (!state.currentBatch) return showToast(t.errCurrentBatch);
    if (!state.currentTime) return showToast(t.errCurrentTime);
    if (!state.supportTopic) return showToast(t.errSupportTopic);
    if (!state.supportIssue) return showToast(t.errSupportIssue);
    showStep(3);
  });

  el("submitFormBtn").addEventListener("click", async () => {
    const t = i18n[state.lang];
    const btn = el("submitFormBtn");
    const btnText = el("btnSubmitText");
    const ticketId = "NHCLC-" + Math.floor(1000 + Math.random() * 9000);

    btn.disabled = true;
    btn.classList.add("opacity-70", "cursor-not-allowed");
    btnText.textContent = t.btnSubmitting;

    const payload = {
      ticketId,
      lang: state.lang,
      purpose: state.purpose,
      fullName: state.fullName,
      mobile: state.mobile,
      email: state.email,
      compFatherName: state.compFatherName,
      compQualification: state.compQualification,
      prevKnowledge: state.prevKnowledge,
      compCourses: state.compCourses,
      compObjective: state.compObjective,
      compReferral: state.compReferral,
      compVisit: state.compVisit,
      compVisitDate: state.compVisitDate,
      compOnlineReason: state.compOnlineReason,
      coachFatherName: state.coachFatherName,
      coachSchool: state.coachSchool,
      coachClass: state.coachClass,
      coachBoard: state.coachBoard,
      coachSubjects: state.coachSubjects,
      coachReferral: state.coachReferral,
      coachVisit: state.coachVisit,
      coachVisitDate: state.coachVisitDate,
      coachOnlineReason: state.coachOnlineReason,
      supportMode: state.supportMode,
      rollNo: state.rollNo,
      currentCourse: state.currentCourse,
      currentBatch: state.currentBatch,
      currentTime: state.currentTime,
      supportTopic: state.supportTopic,
      supportIssue: state.supportIssue,
      urgency: state.urgency,
    };

    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!result.ok) throw new Error(result.error || "Submission failed");

      let summaryLine = "";
      if (state.purpose === "computer") {
        summaryLine = `Computer: ${state.compCourses.join(", ")} · Visit: ${state.compVisitDate || state.compVisit}`;
        el("successDesc").textContent =
          state.compVisit === RARE_VISIT_OPTION
            ? t.succCompOnline
            : t.succCompVisit;
      } else if (state.purpose === "coaching") {
        summaryLine = `${state.coachClass} (${state.coachBoard}) · ${state.coachSubjects.join(", ")} · Visit: ${state.coachVisitDate || state.coachVisit}`;
        el("successDesc").textContent =
          state.coachVisit === RARE_VISIT_OPTION
            ? t.succCoachOnline
            : t.succCoachVisit;
      } else {
        summaryLine = `${state.supportMode}: ${state.supportTopic} · ${state.currentCourse} (${state.currentBatch}, ${state.currentTime})`;
        el("successDesc").textContent = t.succSupport;
      }

      state.lastTicketText = [
        `Ticket: ${ticketId}`,
        `Name: ${state.fullName}`,
        `Mobile: +91 ${state.mobile}`,
        state.rollNo ? `Roll No: ${state.rollNo}` : null,
        `Summary: ${summaryLine}`,
      ]
        .filter(Boolean)
        .join("\n");

      el("ticketBadge").textContent = "Ticket #" + ticketId;
      showStep(4);
    } catch (err) {
      showToast(t.errSubmitFailed);
    } finally {
      btn.disabled = false;
      btn.classList.remove("opacity-70", "cursor-not-allowed");
      btnText.textContent = t.btnSubmit;
    }
  });

  el("copySummaryBtn").addEventListener("click", () => {
    if (!state.lastTicketText) return;
    const done = () => {
      el("btnCopyText").textContent = i18n[state.lang].btnCopied;
      setTimeout(() => {
        el("btnCopyText").textContent = i18n[state.lang].btnCopy;
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(state.lastTicketText)
        .then(done)
        .catch(() => {
          const ta = document.createElement("textarea");
          ta.value = state.lastTicketText;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          done();
        });
    }
  });

  el("newResponseBtn").addEventListener("click", () => {
    state.purpose = "";
    state.fullName = "";
    state.mobile = "";
    state.email = "";
    state.compFatherName = "";
    state.compQualification = "";
    state.prevKnowledge = "";
    state.compCourses = [];
    state.compObjective = "";
    state.compReferral = "";
    state.compVisit = "Today";
    state.compVisitDate = "";
    state.compOnlineReason = "";
    state.coachFatherName = "";
    state.coachSchool = "";
    state.coachClass = "";
    state.coachBoard = "BSEB (Bihar Board)";
    state.coachSubjects = ["All Subjects"];
    state.coachReferral = "";
    state.coachVisit = "Today";
    state.coachVisitDate = "";
    state.coachOnlineReason = "";
    state.supportMode = "Support Request";
    state.rollNo = "";
    state.currentCourse = "";
    state.currentBatch = "";
    state.currentTime = "";
    state.supportTopic = "";
    state.supportIssue = "";
    state.urgency = "Normal";

    [
      "fullName",
      "mobileNumber",
      "emailAddress",
      "compFatherName",
      "compQualification",
      "compVisitDate",
      "compOnlineReason",
      "coachFatherName",
      "coachSchool",
      "coachVisitDate",
      "coachOnlineReason",
      "rollNo",
      "currentCourse",
      "currentBatch",
      "currentTime",
      "supportIssue",
    ].forEach((id) => {
      el(id).value = "";
    });
    el("mobileValidIcon").classList.add("hidden");
    el("rollNoValidIcon").classList.add("hidden");
    el("compVisitDateWrap").classList.add("hidden");
    el("compOnlineReasonWrap").classList.add("hidden");
    el("coachVisitDateWrap").classList.add("hidden");
    el("coachOnlineReasonWrap").classList.add("hidden");
    initOptionGroups();
    renderPurposeCards();
    showStep(1);
  });

  function initOptionGroups() {
    renderPills(
      "prevKnowledgeGroup",
      PREV_KNOWLEDGE,
      state.prevKnowledge,
      (v) => {
        state.prevKnowledge = v;
      },
    );
    renderCompCourses();
    renderPills("compObjectiveGroup", OBJECTIVES, state.compObjective, (v) => {
      state.compObjective = v;
    });
    renderPills("compReferralGroup", REFERRALS, state.compReferral, (v) => {
      state.compReferral = v;
    });
    renderPills("compVisitGroup", VISIT_OPTIONS, state.compVisit, (v) => {
      state.compVisit = v;
      el("compVisitDateWrap").classList.toggle(
        "hidden",
        v !== "Choose Specific Date",
      );
      el("compOnlineReasonWrap").classList.toggle(
        "hidden",
        v !== RARE_VISIT_OPTION,
      );
    });

    renderPills(
      "coachClassGroup",
      COACHING_CLASSES,
      state.coachClass,
      (v) => {
        state.coachClass = v;
      },
      "bg-[#b45309] text-white border-[#b45309]",
    );
    renderPills(
      "coachBoardGroup",
      COACHING_BOARDS,
      state.coachBoard,
      (v) => {
        state.coachBoard = v;
      },
      "bg-[#b45309] text-white border-[#b45309]",
    );
    renderMultiPills(
      "coachSubjectsGroup",
      COACHING_SUBJECTS,
      () => state.coachSubjects,
      (item) => {
        if (item === "All Subjects") {
          state.coachSubjects = ["All Subjects"];
        } else {
          state.coachSubjects = state.coachSubjects.filter(
            (x) => x !== "All Subjects",
          );
          if (state.coachSubjects.includes(item))
            state.coachSubjects = state.coachSubjects.filter(
              (x) => x !== item,
            );
          else state.coachSubjects.push(item);
        }
      },
    );
    renderPills(
      "coachReferralGroup",
      REFERRALS,
      state.coachReferral,
      (v) => {
        state.coachReferral = v;
      },
      "bg-[#b45309] text-white border-[#b45309]",
    );
    renderPills(
      "coachVisitGroup",
      VISIT_OPTIONS,
      state.coachVisit,
      (v) => {
        state.coachVisit = v;
        el("coachVisitDateWrap").classList.toggle(
          "hidden",
          v !== "Choose Specific Date",
        );
        el("coachOnlineReasonWrap").classList.toggle(
          "hidden",
          v !== RARE_VISIT_OPTION,
        );
      },
      "bg-[#b45309] text-white border-[#b45309]",
    );

    renderPills(
      "supportModeGroup",
      SUPPORT_MODES,
      state.supportMode,
      (v) => {
        state.supportMode = v;
      },
      "bg-[#0f766e] text-white border-[#0f766e]",
    );
    renderPills(
      "urgencyGroup",
      URGENCIES,
      state.urgency,
      (v) => {
        state.urgency = v;
      },
      "bg-[#0f766e] text-white border-[#0f766e]",
    );
    renderSupportTopics();
  }

  initOptionGroups();
  applyLanguage();
  if (window.lucide) window.lucide.createIcons();
})();