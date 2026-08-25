/* ==========================================================================
   نظام بلاغات الصحة الإلكترونية - Electronic Health IT Complaint System
   Application Logic: All Parts (1, 2, 3, 4 & 5 Complete)
   Dual Portal System: Employee Portal (index.html) & IT Portal (admin.html)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const isEmployeePage = document.body.dataset.page === 'employee';
  const isAdminPage = document.body.dataset.page === 'admin';

  // Default Mock Data
  const defaultMockComplaints = [
    {
      complaintId: "EHR-2026-00142",
      employeeId: "EMP-9042",
      employeeName: "سارة العتيني",
      departmentId: "DEP-ER",
      departmentName: "التمريض - الطوارئ",
      category: "printers",
      title: "توقف طباعة   تعريف المرضى الجدد",
      description: "توقف طباعة   تعريف المرضى الجدد عند محاولة الطباعة في قسم الطوارئ، مما يعطل إجراءات تسليم المرضى.",
      attachedFileName: "printer_error_screen.png",
      status: "قيد المعالجة",
      statusEn: "IN_PROGRESS",
      priority: "حرج",
      priorityLevel: "high",
      assignedTo: "أحمد محمد",
      createdAt: "9 أغسطس 2026 - 09:12 ص",
      createdAtFull: new Date(Date.now() - 3600000 * 2).toISOString(),
      updatedAtText: "جاري فحص الطابعة والتأكد من الاتصال بالنظام.",
      actionPrompt: null,
      resolutionNote: null,
      history: [
        { time: "9 أغسطس - 09:12 ص", author: "الموظف (سارة)", text: "تم رفع البلاغ من قِبل الموظف." },
        { time: "9 أغسطس - 09:30 ص", author: "الصحة الإلكترونية (أحمد)", text: "تم استلام البلاغ وتحديد الأولوية: حرج." },
        { time: "9 أغسطس - 10:15 ص", author: "أحمد محمد", text: "جاري فحص الطابعة والتأكد من الاتصال بالنظام." }
      ]
    },
    {
      complaintId: "EHR-2026-00115",
      employeeId: "EMP-9042",
      employeeName: "سارة العتيني",
      departmentId: "DEP-ER",
      departmentName: "التمريض - الطوارئ",
      category: "hardware",
      title: "عطل جهاز قارئ الباركود بمحطة التمريض 3",
      description: "جهاز قارئ الباركود الخاص بقراءة الوصفات الطبية لم يعد يستجيب عند المسح.",
      attachedFileName: null,
      status: "بانتظار إفادتك",
      statusEn: "WAITING_FOR_EMPLOYEE",
      priority: "مؤثر",
      priorityLevel: "medium",
      assignedTo: "أحمد محمد",
      createdAt: "6 أغسطس 2026 - 11:45 ص",
      createdAtFull: new Date(Date.now() - 86400000 * 3).toISOString(),
      updatedAtText: "نحتاج منك تزويدنا برقم السيريال الموجود على الملصق الخلفي للجهاز.",
      actionPrompt: "نحتاج منك تزويدنا برقم السيريال الموجود على الملصق الخلفي للجهاز للبدء في استبداله.",
      resolutionNote: null,
      history: [
        { time: "6 أغسطس - 11:45 ص", author: "الموظف (سارة)", text: "تم رفع البلاغ." },
        { time: "6 أغسطس - 12:10 م", author: "الصحة الإلكترونية (أحمد)", text: "تم استلام البلاغ وتعيينه إلى أحمد محمد." },
        { time: "7 أغسطس - 09:00 ص", author: "أحمد محمد", text: "طلب إفادة: نحتاج منك تزويدنا برقم السيريال الموجود على الملصق الخلفي." }
      ]
    },
    {
      complaintId: "EHR-2026-00091",
      employeeId: "EMP-3012",
      employeeName: "د. خالد الغامدي",
      departmentId: "DEP-LAB",
      departmentName: "المختبر",
      category: "ehr",
      title: "توقف نظام الملف الطبي الإلكتروني بالكامل",
      description: "تعذر فتح ملفات المرضى بالنظام الإلكتروني في عيادات المختبر والطوارئ.",
      attachedFileName: null,
      status: "جديد",
      statusEn: "NEW",
      priority: "حرج",
      priorityLevel: "high",
      assignedTo: "غير معين",
      createdAt: "9 أغسطس 2026 - 07:30 ص",
      createdAtFull: new Date(Date.now() - 3600000 * 4).toISOString(),
      updatedAtText: "بلاغ جديد بانتظار التعيين والفرز.",
      actionPrompt: null,
      resolutionNote: null,
      history: [
        { time: "9 أغسطس - 07:30 ص", author: "الموظف (د. خالد)", text: "تم رفع البلاغ." }
      ]
    },
    {
      complaintId: "EHR-2026-00088",
      employeeId: "EMP-9042",
      employeeName: "سارة العتيني",
      departmentId: "DEP-ER",
      departmentName: "التمريض - الطوارئ",
      category: "access",
      title: "طلب صلاحية دخول لنظام التقارير",
      description: "طلب إضافة صلاحية الاطلاع على تقارير الطوارئ اليومية.",
      attachedFileName: null,
      status: "تم الحل",
      statusEn: "RESOLVED",
      priority: "عادي",
      priorityLevel: "low",
      assignedTo: "خالد العتيبي",
      createdAt: "1 أغسطس 2026 - 02:15 م",
      createdAtFull: new Date(Date.now() - 86400000 * 8).toISOString(),
      updatedAtText: "تم تفعيل الصلاحية واختبار الدخول بنجاح. يرجى تأكيد الحل لإغلاق البلاغ.",
      actionPrompt: "قام قسم الصحة الإلكترونية بمعالجة البلاغ وتفعيل الصلاحية. يرجى تأكيد الحل.",
      resolutionNote: "تم تفعيل الصلاحية المطلوبة من شاشة إدارة الحسابات واختبار النفاذ بنجاح.",
      history: [
        { time: "1 أغسطس - 02:15 م", author: "الموظف (سارة)", text: "تم رفع البلاغ." },
        { time: "2 أغسطس - 08:30 ص", author: "الصحة الإلكترونية (خالد)", text: "تم اعتماد الطلب وتعيين البلاغ لخالد العتيبي." },
        { time: "3 أغسطس - 10:00 ص", author: "خالد العتيبي", text: "تم تفعيل الصلاحية واختبار الدخول بنجاح." }
      ]
    },
    {
      complaintId: "EHR-2026-00062",
      employeeId: "EMP-4055",
      employeeName: "منى الشهري",
      departmentId: "DEP-PHARM",
      departmentName: "الصيدلية",
      category: "network",
      title: "بطء شبكة المختبر وتأخر نتائج الفحوصات",
      description: "تأخر ظهور نتائج التحاليل بسبب بطء شبكة الاتصال بالمختبر الرئيسي.",
      attachedFileName: null,
      status: "قيد المعالجة",
      statusEn: "IN_PROGRESS",
      priority: "حرج",
      priorityLevel: "high",
      assignedTo: "محمد علي",
      createdAt: "25 يوليو 2026 - 09:00 ص",
      createdAtFull: new Date(Date.now() - 86400000 * 15).toISOString(),
      updatedAtText: "ارتفعت أولوية البلاغ إلى حرج بسبب تجاوز 14 يوماً بدون حل.",
      actionPrompt: null,
      resolutionNote: null,
      escalatedReason: "تجاوز البلاغ 14 يوماً دون حسم (ضغط التقادم)",
      history: [
        { time: "25 يوليو - 09:00 ص", author: "الموظف (منى)", text: "تم رفع البلاغ." },
        { time: "26 يوليو - 10:00 ص", author: "محمد علي", text: "تم استلام البلاغ وجاري مراجعة الشبكة." },
        { time: "9 أغسطس - 08:00 ص", author: "نظام الفرز الآلي", text: "ارتفعت الأولوية تلقائياً من متوسط إلى حرج بسبب ضغط تقادم العمر (15 يوماً)." }
      ]
    },
    {
      complaintId: "EHR-2026-00033",
      employeeId: "EMP-9042",
      employeeName: "سارة العتيني",
      departmentId: "DEP-ER",
      departmentName: "التمريض - الطوارئ",
      category: "network",
      title: "طلب صلاحية حساب نظام الصيدلية",
      description: "طلب إضافة صلاحية للصيدلي الجديد.",
      attachedFileName: null,
      status: "مغلق",
      statusEn: "CLOSED",
      priority: "عادي",
      priorityLevel: "low",
      assignedTo: "محمد علي",
      createdAt: "20 يوليو 2026 - 10:00 ص",
      createdAtFull: new Date(Date.now() - 86400000 * 20).toISOString(),
      updatedAtText: "تم إغلاق البلاغ بنجاح.",
      actionPrompt: null,
      resolutionNote: "تم منح الصلاحية وإغلاق البلاغ.",
      history: [
        { time: "20 يوليو - 10:00 ص", author: "الموظف (سارة)", text: "تم رفع البلاغ." },
        { time: "22 يوليو - 09:05 ص", author: "النظام", text: "تم إغلاق البلاغ رسمياً." }
      ]
    }
  ];

  const defaultTriageHistory = [
    {
      triageId: "TRIAGE-2026-08-09",
      runDate: "9 أغسطس 2026 - 08:00 ص",
      reviewedCount: 24,
      escalatedCount: 3,
      overdueCount: 5,
      unassignedCount: 2,
      performedBy: "النظام (فرز دوري)"
    },
    {
      triageId: "TRIAGE-2026-08-02",
      runDate: "2 أغسطس 2026 - 08:00 ص",
      reviewedCount: 19,
      escalatedCount: 1,
      overdueCount: 2,
      unassignedCount: 1,
      performedBy: "النظام (فرز دوري)"
    }
  ];

  function getComplaints() {
    const data = localStorage.getItem('health_it_complaints');
    if (!data) {
      localStorage.setItem('health_it_complaints', JSON.stringify(defaultMockComplaints));
      return defaultMockComplaints;
    }
    return JSON.parse(data);
  }

  function saveComplaints(complaints) {
    localStorage.setItem('health_it_complaints', JSON.stringify(complaints));
  }

  function getTriageHistory() {
    const data = localStorage.getItem('health_it_triage_history');
    if (!data) {
      localStorage.setItem('health_it_triage_history', JSON.stringify(defaultTriageHistory));
      return defaultTriageHistory;
    }
    return JSON.parse(data);
  }

  function saveTriageHistory(triageHistory) {
    localStorage.setItem('health_it_triage_history', JSON.stringify(triageHistory));
  }

  // Active View & Role State
  let currentView = isEmployeePage ? '1' : '3';
  let currentRole = isEmployeePage ? 'EMPLOYEE' : 'STAFF';
  let activeFilter = 'ALL';
  let searchQuery = '';
  let activeDetailId = null;

  let activeITDetailId = null;
  let activeITUpdateType = 'public';
  let activeOverrideTicketId = null;

  // DOM Elements
  const viewPart1 = document.getElementById('viewPart1');
  const viewPart2 = document.getElementById('viewPart2');
  const viewPart3 = document.getElementById('viewPart3');
  const viewPart4 = document.getElementById('viewPart4');
  const viewPart5 = document.getElementById('viewPart5');

  const actionRequiredBadge = document.getElementById('actionRequiredBadge');
  const itCriticalBadge = document.getElementById('itCriticalBadge');
  const triageEscalatedBadge = document.getElementById('triageEscalatedBadge');

  const userName = document.getElementById('userName');
  const userRole = document.getElementById('userRole');
  const userAvatar = document.getElementById('userAvatar');
  const btnRoleStaff = document.getElementById('btnRoleStaff');
  const btnRoleManager = document.getElementById('btnRoleManager');

  // Navigation Switcher
  window.switchTab = function (part) {
    currentView = part;
    document.querySelectorAll('.nav-tabs .tab-btn').forEach(btn => {
      if (btn.dataset.part === part) btn.classList.add('active');
      else btn.classList.remove('active');
    });

    if (viewPart1) viewPart1.style.display = 'none';
    if (viewPart2) viewPart2.style.display = 'none';
    if (viewPart3) viewPart3.style.display = 'none';
    if (viewPart4) viewPart4.style.display = 'none';
    if (viewPart5) viewPart5.style.display = 'none';

    if (part === '1' && viewPart1) {
      viewPart1.style.display = 'grid';
      updateUserBadge('EMPLOYEE');
    } else if (part === '2' && viewPart2) {
      viewPart2.style.display = 'block';
      updateUserBadge('EMPLOYEE');
      showComplaintsListScreen();
      renderComplaintsList();
    } else if (part === '3' && viewPart3) {
      viewPart3.style.display = 'block';
      updateUserBadge(currentRole);
      showITDashboardScreen();
      renderITDashboardAndTable();
    } else if (part === '4' && viewPart4) {
      viewPart4.style.display = 'block';
      updateUserBadge('MANAGER');
      renderTriagePortal();
    } else if (part === '5' && viewPart5) {
      viewPart5.style.display = 'block';
      updateUserBadge('MANAGER');
      renderReportsAnalyticsPortal();
    }
  };

  document.querySelectorAll('.nav-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.part));
  });

  window.switchUserRole = function (role) {
    currentRole = role;
    if (role === 'STAFF') {
      if (btnRoleStaff) btnRoleStaff.classList.add('active');
      if (btnRoleManager) btnRoleManager.classList.remove('active');
    } else {
      if (btnRoleManager) btnRoleManager.classList.add('active');
      if (btnRoleStaff) btnRoleStaff.classList.remove('active');
    }
    updateUserBadge(role);
    if (currentView === '3') renderITDashboardAndTable();
  };

  function updateUserBadge(mode) {
    if (!userName || !userRole || !userAvatar) return;
    if (mode === 'EMPLOYEE') {
      userName.textContent = 'سارة العتيني';
      userRole.textContent = 'تمريض الطوارئ';
      userAvatar.textContent = 'س';
    } else if (mode === 'STAFF') {
      userName.textContent = 'أحمد محمد';
      userRole.textContent = 'دعم الصحة الإلكترونية';
      userAvatar.textContent = 'أ';
    } else if (mode === 'MANAGER') {
      userName.textContent = 'د. عبدالمحسن القحطاني';
      userRole.textContent = 'مدير الصحة الإلكترونية';
      userAvatar.textContent = 'ع';
    }
  }

  // Toast System
  const toastContainer = document.getElementById('toastContainer');
  function showToast(message, type = 'info') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast-glass';
    let borderStyle = 'var(--teal-600)';
    if (type === 'success') borderStyle = 'var(--accent-emerald)';
    if (type === 'warning') borderStyle = 'var(--accent-amber)';
    toast.style.borderRightColor = borderStyle;
    toast.innerHTML = `<span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-20px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 3000);
  }

  function updateGlobalBadges() {
    const complaints = getComplaints();
    const waitingCount = complaints.filter(c => c.statusEn === 'WAITING_FOR_EMPLOYEE').length;
    if (actionRequiredBadge) {
      if (waitingCount > 0) {
        actionRequiredBadge.textContent = waitingCount;
        actionRequiredBadge.style.display = 'inline-block';
      } else {
        actionRequiredBadge.style.display = 'none';
      }
    }

    const criticalCount = complaints.filter(c => c.priorityLevel === 'high' && c.statusEn !== 'CLOSED').length;
    if (itCriticalBadge) {
      if (criticalCount > 0) {
        itCriticalBadge.textContent = criticalCount;
        itCriticalBadge.style.display = 'inline-block';
      } else {
        itCriticalBadge.style.display = 'none';
      }
    }

    const escalatedCount = complaints.filter(c => c.escalatedReason && c.statusEn !== 'CLOSED').length;
    if (triageEscalatedBadge) {
      if (escalatedCount > 0) {
        triageEscalatedBadge.textContent = escalatedCount;
        triageEscalatedBadge.style.display = 'inline-block';
      } else {
        triageEscalatedBadge.style.display = 'none';
      }
    }
  }


  // ==================== PART 1 FORM LOGIC ====================
  const complaintForm = document.getElementById('complaintForm');
  const problemDescription = document.getElementById('problemDescription');
  const charCount = document.getElementById('charCount');
  const categoryCards = document.querySelectorAll('.category-card');
  const urgencyCards = document.querySelectorAll('.urgency-card');
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('fileInput');
  const filePreview = document.getElementById('filePreview');
  const fileThumb = document.getElementById('fileThumb');
  const fileName = document.getElementById('fileName');
  const fileSize = document.getElementById('fileSize');
  const removeFileBtn = document.getElementById('removeFileBtn');
  const successModal = document.getElementById('successModal');
  const generatedTicketId = document.getElementById('generatedTicketId');
  const copyTicketBtn = document.getElementById('copyTicketBtn');

  let selectedCategory = 'printers';
  let selectedUrgency = 'high';
  let attachedFile = null;

  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      categoryCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedCategory = card.dataset.category;
    });
  });

  urgencyCards.forEach(card => {
    card.addEventListener('click', () => {
      urgencyCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedUrgency = card.dataset.level;
    });
  });

  if (problemDescription) {
    problemDescription.addEventListener('input', () => {
      const length = problemDescription.value.length;
      charCount.textContent = `${length} / 500`;
      charCount.style.color = length > 500 ? 'var(--accent-rose)' : 'var(--text-dim)';
    });
  }

  if (dropzone) {
    dropzone.addEventListener('click', () => fileInput.click());
    dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files.length > 0) handleFileUpload(e.dataTransfer.files[0]);
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) handleFileUpload(e.target.files[0]);
    });
  }

  function handleFileUpload(file) {
    if (file.size > 5 * 1024 * 1024) {
      showToast('الملف يتجاوز الحد الأقصى (5 ميجابايت)', 'warning');
      return;
    }
    attachedFile = file;
    fileName.textContent = file.name;
    fileSize.textContent = (file.size / (1024 * 1024)).toFixed(2) + ' MB';

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => fileThumb.src = e.target.result;
      reader.readAsDataURL(file);
    } else {
      fileThumb.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%230d9488"%3E%3Cpath d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/%3E%3C/svg%3E';
    }
    dropzone.style.display = 'none';
    filePreview.style.display = 'flex';
    showToast('تم إرفاق الملف بنجاح', 'success');
  }

  if (removeFileBtn) {
    removeFileBtn.addEventListener('click', () => {
      attachedFile = null;
      fileInput.value = '';
      filePreview.style.display = 'none';
      dropzone.style.display = 'block';
    });
  }

  if (complaintForm) {
    complaintForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const descriptionText = problemDescription.value.trim();
      if (!descriptionText) {
        showToast('يرجى كتابة وصف المشكلة', 'warning');
        return;
      }

      const ticketId = generateTicketId();
      const nowStr = new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long', year: 'numeric' }) + ' - ' + new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

      const newComplaint = {
        complaintId: ticketId,
        employeeId: 'EMP-9042',
        employeeName: 'سارة العتيني',
        departmentId: 'DEP-ER',
        departmentName: 'التمريض - الطوارئ',
        category: selectedCategory,
        title: descriptionText.length > 40 ? descriptionText.substring(0, 40) + '...' : descriptionText,
        description: descriptionText,
        attachedFileName: attachedFile ? attachedFile.name : null,
        status: 'جديد',
        statusEn: 'NEW',
        priority: selectedUrgency === 'high' ? 'حرج' : selectedUrgency === 'medium' ? 'مؤثر' : 'عادي',
        priorityLevel: selectedUrgency,
        assignedTo: 'غير معين',
        createdAt: nowStr,
        createdAtFull: new Date().toISOString(),
        updatedAtText: 'تم رفع البلاغ وهو في انتظار مراجعة قسم الصحة الإلكترونية.',
        actionPrompt: null,
        resolutionNote: null,
        history: [
          { time: nowStr, author: 'الموظف (سارة)', text: 'تم رفع البلاغ من قِبل الموظف.' }
        ]
      };

      const complaints = getComplaints();
      complaints.unshift(newComplaint);
      saveComplaints(complaints);

      generatedTicketId.textContent = ticketId;
      successModal.classList.add('active');
      updateGlobalBadges();
    });
  }

  function generateTicketId() {
    let count = parseInt(localStorage.getItem('health_it_ticket_counter') || '142');
    count++;
    localStorage.setItem('health_it_ticket_counter', count.toString());
    const paddedCount = String(count).padStart(5, '0');
    return `EHR-2026-${paddedCount}`;
  }

  if (copyTicketBtn) {
    copyTicketBtn.addEventListener('click', () => {
      const textToCopy = generatedTicketId.textContent;
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`تم نسخ الرقم ${textToCopy}`, 'success');
      });
    });
  }

  window.closeModalAndReset = function () {
    if (successModal) successModal.classList.remove('active');
    if (problemDescription) problemDescription.value = '';
    if (charCount) charCount.textContent = '0 / 500';
    if (removeFileBtn) removeFileBtn.click();
    showToast('جاهز لبلاغ جديد', 'info');
  };

  window.goToMyTickets = function () {
    if (successModal) successModal.classList.remove('active');
    switchTab('2');
  };

  window.loadPreset = function (presetIndex) {
    if (presetIndex === 1) {
      categoryCards.forEach(c => c.classList.remove('selected'));
      document.querySelector('[data-category="printers"]').classList.add('selected');
      selectedCategory = 'printers';
      urgencyCards.forEach(c => c.classList.remove('selected'));
      document.querySelector('[data-level="high"]').classList.add('selected');
      selectedUrgency = 'high';
      problemDescription.value = 'توقف طباعة   المرضى في قسم الطوارئ.';
      problemDescription.dispatchEvent(new Event('input'));
      showToast('تم تعبئة: عطل طابعة الطوارئ', 'success');
    } else if (presetIndex === 2) {
      categoryCards.forEach(c => c.classList.remove('selected'));
      document.querySelector('[data-category="network"]').classList.add('selected');
      selectedCategory = 'network';
      urgencyCards.forEach(c => c.classList.remove('selected'));
      document.querySelector('[data-level="medium"]').classList.add('selected');
      selectedUrgency = 'medium';
      problemDescription.value = 'بطء شبكة المختبر وتعذر استعلام نتائج الفحص.';
      problemDescription.dispatchEvent(new Event('input'));
      showToast('تم تعبئة: عطل نتائج المختبر', 'success');
    } else if (presetIndex === 3) {
      categoryCards.forEach(c => c.classList.remove('selected'));
      document.querySelector('[data-category="access"]').classList.add('selected');
      selectedCategory = 'access';
      urgencyCards.forEach(c => c.classList.remove('selected'));
      document.querySelector('[data-level="low"]').classList.add('selected');
      selectedUrgency = 'low';
      problemDescription.value = 'طلب منح صلاحية دخول لنظام الصيدلية الإلكترونية.';
      problemDescription.dispatchEvent(new Event('input'));
      showToast('تم تعبئة: طلب صلاحية الصيدلية', 'success');
    }
  };


  // ==================== PART 2: MY COMPLAINTS LOGIC ====================
  const complaintsListScreen = document.getElementById('complaintsListScreen');
  const complaintDetailScreen = document.getElementById('complaintDetailScreen');
  const complaintsCardsGrid = document.getElementById('complaintsCardsGrid');
  const searchInput = document.getElementById('searchInput');
  const filterPills = document.querySelectorAll('.filter-pill');
  const backToListBtn = document.getElementById('backToListBtn');

  const statTotal = document.getElementById('statTotal');
  const statInProgress = document.getElementById('statInProgress');
  const statWaiting = document.getElementById('statWaiting');
  const statClosed = document.getElementById('statClosed');

  const detailTicketId = document.getElementById('detailTicketId');
  const detailTitle = document.getElementById('detailTitle');
  const detailHeaderBadges = document.getElementById('detailHeaderBadges');
  const detailDepartment = document.getElementById('detailDepartment');
  const detailEmployee = document.getElementById('detailEmployee');
  const detailDate = document.getElementById('detailDate');
  const detailPriority = document.getElementById('detailPriority');
  const actionRequiredBox = document.getElementById('actionRequiredBox');
  const timelineContainer = document.getElementById('timelineContainer');
  const statusBanner = document.getElementById('statusBanner');
  const detailDescriptionText = document.getElementById('detailDescriptionText');
  const detailAttachmentContainer = document.getElementById('detailAttachmentContainer');
  const detailAttachmentBox = document.getElementById('detailAttachmentBox');

  function showComplaintsListScreen() {
    if (complaintsListScreen) complaintsListScreen.style.display = 'block';
    if (complaintDetailScreen) complaintDetailScreen.style.display = 'none';
    activeDetailId = null;
  }

  function renderComplaintsList() {
    const complaints = getComplaints();
    updateGlobalBadges();

    if (statTotal) statTotal.textContent = complaints.length;
    if (statInProgress) statInProgress.textContent = complaints.filter(c => c.statusEn === 'IN_PROGRESS' || c.statusEn === 'NEW' || c.statusEn === 'RECEIVED').length;
    if (statWaiting) statWaiting.textContent = complaints.filter(c => c.statusEn === 'WAITING_FOR_EMPLOYEE').length;
    if (statClosed) statClosed.textContent = complaints.filter(c => c.statusEn === 'CLOSED' || c.statusEn === 'RESOLVED').length;

    let filtered = complaints.filter(c => {
      if (activeFilter === 'ALL') return true;
      return c.statusEn === activeFilter;
    });

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(c =>
        c.complaintId.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    }

    if (!complaintsCardsGrid) return;
    complaintsCardsGrid.innerHTML = '';
    if (filtered.length === 0) {
      complaintsCardsGrid.innerHTML = `
        <div class="glass-panel" style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--text-muted);">
          <div style="font-weight: 700; font-size: 1rem; color: #0f172a;">لا توجد بلاغات تطابق البحث</div>
        </div>
      `;
      return;
    }

    filtered.forEach(c => {
      const card = document.createElement('div');
      card.className = 'glass-panel complaint-card';
      card.onclick = () => openComplaintDetail(c.complaintId);

      const statusClass = `status-${c.statusEn}`;
      const priorityClass = `priority-${c.priorityLevel || 'low'}`;

      card.innerHTML = `
        <div>
          <div class="card-top-row">
            <span class="ticket-id-badge">${c.complaintId}</span>
            <span class="priority-badge ${priorityClass}">${c.priority}</span>
          </div>
          <h3 class="card-title-text" style="margin-top: 10px;">${c.title}</h3>
          <div style="margin-top: 12px;">
            <span class="card-status-badge ${statusClass}">
              ${getStatusDot(c.statusEn)} ${c.status}
            </span>
          </div>
        </div>
        <div>
          <div class="last-update-box">
            <strong>آخر تحديث:</strong> ${c.updatedAtText || 'لا يوجد تحديث حتى الآن'}
          </div>
          <div class="card-footer-meta" style="margin-top: 12px;">
            <span>أُرسل: ${c.createdAt}</span>
            <span style="color: var(--primary-600); font-weight: 800;">عرض التفاصيل ←</span>
          </div>
        </div>
      `;
      complaintsCardsGrid.appendChild(card);
    });
  }

  function getStatusDot(statusEn) {
    if (statusEn === 'WAITING_FOR_EMPLOYEE') return '<span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:var(--accent-rose);"></span>';
    if (statusEn === 'IN_PROGRESS') return '<span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:var(--accent-amber);"></span>';
    if (statusEn === 'RESOLVED' || statusEn === 'CLOSED') return '<span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:var(--accent-emerald);"></span>';
    return '<span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:var(--primary-600);"></span>';
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeFilter = pill.dataset.filter;
      renderComplaintsList();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderComplaintsList();
    });
  }

  function openComplaintDetail(ticketId) {
    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === ticketId);
    if (!c) return;

    activeDetailId = ticketId;
    if (complaintsListScreen) complaintsListScreen.style.display = 'none';
    if (complaintDetailScreen) complaintDetailScreen.style.display = 'block';

    detailTicketId.textContent = c.complaintId;
    detailTitle.textContent = c.title;
    detailDepartment.textContent = c.departmentName;
    detailEmployee.textContent = c.employeeName;
    detailDate.textContent = c.createdAt;
    detailPriority.textContent = c.priority;
    detailDescriptionText.textContent = c.description;

    const statusClass = `status-${c.statusEn}`;
    const priorityClass = `priority-${c.priorityLevel || 'low'}`;

    detailHeaderBadges.innerHTML = `
      <span class="card-status-badge ${statusClass}">
        ${getStatusDot(c.statusEn)} ${c.status}
      </span>
      <span class="priority-badge ${priorityClass}" style="font-size: 0.8rem; padding: 6px 12px;">
        الأولوية: ${c.priority}
      </span>
    `;

    statusBanner.className = `current-status-banner ${statusClass}`;
    statusBanner.innerHTML = `${c.status}`;

    if (c.attachedFileName) {
      detailAttachmentContainer.style.display = 'block';
      detailAttachmentBox.innerHTML = `<div style="font-size: 0.85rem; font-weight: 700; color: #0f172a;">📎 ${c.attachedFileName}</div>`;
    } else {
      detailAttachmentContainer.style.display = 'none';
    }

    const publicHistory = (c.history || []).filter(h => !h.isInternal);
    renderTimeline(publicHistory);
    renderActionRequiredBox(c);
  }

  if (backToListBtn) backToListBtn.addEventListener('click', showComplaintsListScreen);

  function renderTimeline(historyItems) {
    if (!timelineContainer) return;
    timelineContainer.innerHTML = '';
    if (!historyItems || historyItems.length === 0) {
      timelineContainer.innerHTML = '<div style="font-size:0.8rem; color:var(--text-dim);">لا يوجد سجل تحديثات بعد.</div>';
      return;
    }

    historyItems.forEach(item => {
      const isUser = item.author.includes('الموظف') || item.author.includes('سارة');
      const isInternal = item.isInternal;
      const div = document.createElement('div');
      div.className = `timeline-item ${isUser ? 'item-user' : ''} ${isInternal ? 'item-internal' : ''}`;

      div.innerHTML = `
        <div class="timeline-marker"></div>
        <div class="timeline-content">
          <div class="timeline-time">${item.time}</div>
          <div class="timeline-text">
            ${isInternal ? '<span class="badge-internal-tag">ملاحظة داخلية</span>' : ''}
            ${item.text}
          </div>
          <div class="timeline-author">${item.author}</div>
        </div>
      `;
      timelineContainer.appendChild(div);
    });
  }

  function renderActionRequiredBox(complaint) {
    if (!actionRequiredBox) return;
    actionRequiredBox.style.display = 'none';
    actionRequiredBox.className = 'glass-panel action-required-panel';

    if (complaint.statusEn === 'WAITING_FOR_EMPLOYEE') {
      actionRequiredBox.style.display = 'block';
      actionRequiredBox.innerHTML = `
        <div class="action-title text-rose">
          <span>مطلوب إفادتك لمعالجة البلاغ</span>
        </div>
        <div class="action-desc">
          ${complaint.actionPrompt || 'يحتاج فريق الدعم التقني إلى معلومات إضافية منك لمتابعة الحل.'}
        </div>
        <form id="employeeResponseForm" class="action-form" onsubmit="event.preventDefault();">
          <textarea id="employeeResponseInput" class="glass-textarea" placeholder="اكتب الإفادة أو المعلومة المطلوبة هنا..." required></textarea>
          <button type="submit" class="btn-submit-glass" style="padding: 12px; font-size: 0.9rem;">
            إرسال الإفادة
          </button>
        </form>
      `;

      document.getElementById('employeeResponseForm').addEventListener('submit', () => {
        const text = document.getElementById('employeeResponseInput').value.trim();
        if (!text) return;
        submitEmployeeResponse(complaint.complaintId, text);
      });
    }
    else if (complaint.statusEn === 'RESOLVED') {
      actionRequiredBox.style.display = 'block';
      actionRequiredBox.classList.add('panel-resolved');

      actionRequiredBox.innerHTML = `
        <div class="action-title text-teal">
          <span>تمت معالجة البلاغ من قِبل الدعم التقني</span>
        </div>
        <div class="action-desc">
          تفاصيل الحل: ${complaint.resolutionNote || complaint.updatedAtText || 'تم حل المشكلة بنجاح.'}
          <br><strong>هل تم حل المشكلة بالفعل من طرفك؟</strong>
        </div>
        <div style="display: flex; gap: 12px;">
          <button class="btn-submit-glass" style="flex: 1; padding: 11px; font-size: 0.88rem; background: linear-gradient(135deg, #059669, #0d9488);" onclick="confirmResolution('${complaint.complaintId}', true)">
            نعم، تم الحل
          </button>
          <button class="btn-secondary-glass" style="flex: 1; padding: 11px; font-size: 0.88rem; border-color: var(--accent-rose); color: var(--accent-rose);" onclick="confirmResolution('${complaint.complaintId}', false)">
            المشكلة ما زالت موجودة
          </button>
        </div>
      `;
    }
  }

  function submitEmployeeResponse(ticketId, responseText) {
    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === ticketId);
    if (!c) return;

    const nowStr = new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long' }) + ' - ' + new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

    c.status = 'قيد المعالجة';
    c.statusEn = 'IN_PROGRESS';
    c.updatedAtText = `تم إرسال إفادة الموظف: "${responseText}"`;
    c.actionPrompt = null;

    c.history.push({
      time: nowStr,
      author: 'الموظف (سارة)',
      text: `إفادة الموظف: ${responseText}`
    });

    c.history.push({
      time: nowStr,
      author: 'الصحة الإلكترونية',
      text: 'تم استلام الإفادة واستكمال المعالجة.'
    });

    saveComplaints(complaints);
    showToast('تم إرسال إفادتك بنجاح', 'success');
    openComplaintDetail(ticketId);
    updateGlobalBadges();
  }

  window.confirmResolution = function (ticketId, isResolved) {
    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === ticketId);
    if (!c) return;

    const nowStr = new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long' }) + ' - ' + new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

    if (isResolved) {
      c.status = 'مغلق';
      c.statusEn = 'CLOSED';
      c.updatedAtText = 'تم تأكيد الحل من الموظف وإغلاق البلاغ رسمياً.';
      c.history.push({
        time: nowStr,
        author: 'الموظف (سارة)',
        text: 'قام الموظف بتأكيد حل المشكلة.'
      });
      c.history.push({
        time: nowStr,
        author: 'النظام',
        text: 'تم إغلاق البلاغ رسمياً.'
      });
      showToast('تم تأكيد الحل وإغلاق البلاغ بنجاح', 'success');
    } else {
      c.status = 'قيد المعالجة';
      c.statusEn = 'IN_PROGRESS';
      c.updatedAtText = 'الموظف أفاد بأن المشكلة ما زالت موجودة، تم إعادة فتح البلاغ.';
      c.history.push({
        time: nowStr,
        author: 'الموظف (سارة)',
        text: 'أفاد الموظف بأن المشكلة ما زالت موجودة ولم تحل بالكامل.'
      });
      c.history.push({
        time: nowStr,
        author: 'قسم الصحة الإلكترونية',
        text: 'تم إعادة فتح البلاغ ومتابعة المعالجة.'
      });
      showToast('تمت إعادة فتح البلاغ لمتابعة المعالجة', 'warning');
    }

    saveComplaints(complaints);
    openComplaintDetail(ticketId);
    updateGlobalBadges();
  };


  // ==================== PART 3: COMPLAINT MANAGEMENT LOGIC ====================

  const itDashboardScreen = document.getElementById('itDashboardScreen');
  const itTicketProcessingScreen = document.getElementById('itTicketProcessingScreen');
  const attentionItemsGrid = document.getElementById('attentionItemsGrid');
  const itComplaintsTableBody = document.getElementById('itComplaintsTableBody');
  const teamWorkloadGrid = document.getElementById('teamWorkloadGrid');

  const itStatTotal = document.getElementById('itStatTotal');
  const itStatCritical = document.getElementById('itStatCritical');
  const itStatInProgress = document.getElementById('itStatInProgress');
  const itStatOverdue = document.getElementById('itStatOverdue');

  const itSearchInput = document.getElementById('itSearchInput');
  const itFilterStatus = document.getElementById('itFilterStatus');
  const itFilterPriority = document.getElementById('itFilterPriority');
  const itFilterDepartment = document.getElementById('itFilterDepartment');
  const itFilterAssignee = document.getElementById('itFilterAssignee');
  const itSortBy = document.getElementById('itSortBy');

  const itDetailTicketId = document.getElementById('itDetailTicketId');
  const itDetailTitle = document.getElementById('itDetailTitle');
  const itDetailSender = document.getElementById('itDetailSender');
  const itDetailDept = document.getElementById('itDetailDept');
  const itDetailBadges = document.getElementById('itDetailBadges');
  const itSelectCategory = document.getElementById('itSelectCategory');
  const itSelectPriority = document.getElementById('itSelectPriority');
  const itSelectAssignee = document.getElementById('itSelectAssignee');
  const itSelectStatus = document.getElementById('itSelectStatus');
  const itAuditTimelineContainer = document.getElementById('itAuditTimelineContainer');
  const itDetailDescriptionText = document.getElementById('itDetailDescriptionText');
  const itDetailAttachmentContainer = document.getElementById('itDetailAttachmentContainer');
  const itDetailAttachmentBox = document.getElementById('itDetailAttachmentBox');

  const resolutionModal = document.getElementById('resolutionModal');
  const resolutionNoteInput = document.getElementById('resolutionNoteInput');

  function showITDashboardScreen() {
    if (itDashboardScreen) itDashboardScreen.style.display = 'block';
    if (itTicketProcessingScreen) itTicketProcessingScreen.style.display = 'none';
    activeITDetailId = null;
  }

  if (document.getElementById('itBackToListBtn')) {
    document.getElementById('itBackToListBtn').addEventListener('click', showITDashboardScreen);
  }

  function renderITDashboardAndTable() {
    const complaints = getComplaints();
    updateGlobalBadges();

    const totalOpen = complaints.filter(c => c.statusEn !== 'CLOSED').length;
    const criticalCount = complaints.filter(c => c.priorityLevel === 'high' && c.statusEn !== 'CLOSED').length;
    const inProgressCount = complaints.filter(c => c.statusEn === 'IN_PROGRESS' || c.statusEn === 'RECEIVED').length;
    const overdueCount = complaints.filter(c => {
      const createdTime = new Date(c.createdAtFull || Date.now()).getTime();
      const diffDays = (Date.now() - createdTime) / (1000 * 3600 * 24);
      return diffDays > 5 && c.statusEn !== 'CLOSED';
    }).length;

    if (itStatTotal) itStatTotal.textContent = totalOpen;
    if (itStatCritical) itStatCritical.textContent = criticalCount;
    if (itStatInProgress) itStatInProgress.textContent = inProgressCount;
    if (itStatOverdue) itStatOverdue.textContent = overdueCount;

    const attentionList = complaints.filter(c =>
      (c.priorityLevel === 'high' || c.statusEn === 'WAITING_FOR_EMPLOYEE') && c.statusEn !== 'CLOSED'
    );

    if (attentionItemsGrid) {
      attentionItemsGrid.innerHTML = '';
      if (attentionList.length === 0) {
        attentionItemsGrid.innerHTML = '<div style="font-size:0.85rem; color:var(--text-dim);">لا توجد بلاغات حرجة تتطلب تدخلاً فورياً الآن.</div>';
      } else {
        attentionList.forEach(c => {
          const item = document.createElement('div');
          item.className = 'attention-card-item';
          item.onclick = () => openITTicketProcessing(c.complaintId);
          item.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="attention-ticket-id">${c.complaintId}</span>
              <span class="priority-badge priority-${c.priorityLevel || 'high'}">${c.priority}</span>
            </div>
            <div class="attention-item-title">${c.title}</div>
            <div style="font-size:0.75rem; color:var(--text-dim); display:flex; justify-content:space-between; margin-top:4px;">
              <span>${c.departmentName}</span>
              <span style="color:var(--accent-rose); font-weight:800;">إجراء مطلوب ←</span>
            </div>
          `;
          attentionItemsGrid.appendChild(item);
        });
      }
    }

    let filtered = complaints.filter(c => {
      if (itFilterStatus && itFilterStatus.value !== 'ALL' && c.statusEn !== itFilterStatus.value) return false;
      if (itFilterPriority && itFilterPriority.value !== 'ALL' && c.priorityLevel !== itFilterPriority.value) return false;
      if (itFilterDepartment && itFilterDepartment.value !== 'ALL' && c.departmentName !== itFilterDepartment.value) return false;
      if (itFilterAssignee && itFilterAssignee.value !== 'ALL') {
        if (itFilterAssignee.value === 'UNASSIGNED') {
          if (c.assignedTo && c.assignedTo !== 'غير معين') return false;
        } else {
          if (c.assignedTo !== itFilterAssignee.value) return false;
        }
      }
      return true;
    });

    if (itSearchInput && itSearchInput.value.trim() !== '') {
      const q = itSearchInput.value.toLowerCase().trim();
      filtered = filtered.filter(c =>
        c.complaintId.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.employeeName.toLowerCase().includes(q) ||
        c.departmentName.toLowerCase().includes(q)
      );
    }

    filtered.sort((a, b) => {
      if (itSortBy && itSortBy.value === 'PRIORITY') {
        const pMap = { high: 3, medium: 2, low: 1 };
        return (pMap[b.priorityLevel] || 1) - (pMap[a.priorityLevel] || 1);
      } else if (itSortBy && itSortBy.value === 'DATE_ASC') {
        return new Date(a.createdAtFull || 0) - new Date(b.createdAtFull || 0);
      } else {
        return new Date(b.createdAtFull || 0) - new Date(a.createdAtFull || 0);
      }
    });

    if (itComplaintsTableBody) {
      itComplaintsTableBody.innerHTML = '';
      if (filtered.length === 0) {
        itComplaintsTableBody.innerHTML = `
          <tr>
            <td colspan="9" style="text-align: center; color: var(--text-dim); padding: 30px;">
              لا توجد بلاغات تطابق الفلاتر المحددة.
            </td>
          </tr>
        `;
      } else {
        filtered.forEach(c => {
          const tr = document.createElement('tr');
          tr.onclick = () => openITTicketProcessing(c.complaintId);

          const statusClass = `status-${c.statusEn}`;
          const priorityClass = `priority-${c.priorityLevel || 'low'}`;
          const ageText = calculateAgeText(c.createdAtFull);

          tr.innerHTML = `
            <td><span class="table-ticket-id">${c.complaintId}</span></td>
            <td style="font-weight: 800; max-width: 220px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${c.title}</td>
            <td><div style="font-weight:700;">${c.departmentName}</div><div style="font-size:0.72rem; color:var(--text-dim);">${c.employeeName}</div></td>
            <td><span class="card-status-badge ${statusClass}" style="font-size:0.75rem; padding:4px 10px;">${c.status}</span></td>
            <td><span class="priority-badge ${priorityClass}">${c.priority}</span></td>
            <td style="font-size:0.78rem; font-weight:700; color:var(--text-muted);">${getCategoryLabel(c.category)}</td>
            <td><span class="table-assignee-tag">${c.assignedTo || 'غير معين'}</span></td>
            <td style="font-size:0.78rem; color:var(--text-dim);">${ageText}</td>
            <td><button class="btn-primary-sm" style="padding: 4px 10px; font-size:0.75rem;" onclick="event.stopPropagation(); openITTicketProcessing('${c.complaintId}')">معالجة ←</button></td>
          `;
          itComplaintsTableBody.appendChild(tr);
        });
      }
    }

    renderTeamWorkload(complaints);
  }

  function getCategoryLabel(catKey) {
    const map = {
      printers: '  وطابعات',
      ehr: 'الملف الطبي EHR',
      network: 'شبكة وتوصيل',
      access: 'صلاحيات حساب',
      hardware: 'أجهزة وملحقات'
    };
    return map[catKey] || 'عام';
  }

  function calculateAgeText(isoString) {
    if (!isoString) return 'اليوم';
    const diffHours = (Date.now() - new Date(isoString).getTime()) / (1000 * 3600);
    if (diffHours < 24) return `منذ ${Math.max(1, Math.round(diffHours))} ساعة`;
    const diffDays = Math.round(diffHours / 24);
    return `منذ ${diffDays} يوم`;
  }

  [itSearchInput, itFilterStatus, itFilterPriority, itFilterDepartment, itFilterAssignee, itSortBy].forEach(elem => {
    if (elem) {
      elem.addEventListener('change', renderITDashboardAndTable);
      elem.addEventListener('input', renderITDashboardAndTable);
    }
  });

  function renderTeamWorkload(complaints) {
    if (!teamWorkloadGrid) return;
    const teamMembers = [
      { name: 'أحمد محمد', role: 'الدعم الفني' },
      { name: 'محمد علي', role: 'الشبكات والاتصالات' },
      { name: 'خالد العتيبي', role: 'إدارة الأنظمة' }
    ];

    teamWorkloadGrid.innerHTML = '';
    teamMembers.forEach(member => {
      const assignedCount = complaints.filter(c => c.assignedTo === member.name && c.statusEn !== 'CLOSED').length;
      const inProgressCount = complaints.filter(c => c.assignedTo === member.name && c.statusEn === 'IN_PROGRESS').length;
      const progressPercent = Math.min(100, Math.round((assignedCount / 8) * 100));

      const card = document.createElement('div');
      card.className = 'workload-card';
      card.innerHTML = `
        <div class="workload-name">${member.name} <span style="font-size:0.75rem; color:var(--teal-600); font-weight:600;">(${member.role})</span></div>
        <div class="workload-stats-row">
          <span>بلاغات مفتوحة: <strong>${assignedCount}</strong></span>
          <span>قيد المعالجة: <strong>${inProgressCount}</strong></span>
        </div>
        <div class="workload-progress-track">
          <div class="workload-progress-fill" style="width: ${progressPercent}%;"></div>
        </div>
      `;
      teamWorkloadGrid.appendChild(card);
    });
  }

  function openITTicketProcessing(ticketId) {
    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === ticketId);
    if (!c) return;

    activeITDetailId = ticketId;
    if (itDashboardScreen) itDashboardScreen.style.display = 'none';
    if (itTicketProcessingScreen) itTicketProcessingScreen.style.display = 'block';

    itDetailTicketId.textContent = c.complaintId;
    itDetailTitle.textContent = c.title;
    itDetailSender.textContent = c.employeeName;
    itDetailDept.textContent = c.departmentName;
    itDetailDescriptionText.textContent = c.description;

    const statusClass = `status-${c.statusEn}`;
    const priorityClass = `priority-${c.priorityLevel || 'low'}`;

    itDetailBadges.innerHTML = `
      <span class="card-status-badge ${statusClass}">${c.status}</span>
      <span class="priority-badge ${priorityClass}">${c.priority}</span>
    `;

    itSelectCategory.value = c.category || 'printers';
    itSelectPriority.value = c.priorityLevel || 'medium';
    itSelectAssignee.value = c.assignedTo || 'غير معين';
    itSelectStatus.value = c.statusEn || 'NEW';

    if (c.attachedFileName) {
      itDetailAttachmentContainer.style.display = 'block';
      itDetailAttachmentBox.innerHTML = `<div style="font-size: 0.85rem; font-weight: 700; color: #0f172a;">📎 ${c.attachedFileName}</div>`;
    } else {
      itDetailAttachmentContainer.style.display = 'none';
    }

    renderITAuditTimeline(c.history);
  }

  function renderITAuditTimeline(historyItems) {
    if (!itAuditTimelineContainer) return;
    itAuditTimelineContainer.innerHTML = '';
    if (!historyItems || historyItems.length === 0) {
      itAuditTimelineContainer.innerHTML = '<div style="font-size:0.8rem; color:var(--text-dim);">لا يوجد سجل تدقيق بعد.</div>';
      return;
    }

    historyItems.forEach(item => {
      const isUser = item.author.includes('الموظف') || item.author.includes('سارة');
      const isInternal = item.isInternal;
      const div = document.createElement('div');
      div.className = `timeline-item ${isUser ? 'item-user' : ''} ${isInternal ? 'item-internal' : ''}`;

      div.innerHTML = `
        <div class="timeline-marker"></div>
        <div class="timeline-content">
          <div class="timeline-time">${item.time}</div>
          <div class="timeline-text">
            ${isInternal ? '<span class="badge-internal-tag">ملاحظة داخلية</span>' : ''}
            ${item.text}
          </div>
          <div class="timeline-author">${item.author}</div>
        </div>
      `;
      itAuditTimelineContainer.appendChild(div);
    });
  }

  window.saveITTicketChanges = function () {
    if (!activeITDetailId) return;
    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === activeITDetailId);
    if (!c) return;

    const nowStr = new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long' }) + ' - ' + new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    const staffName = currentRole === 'MANAGER' ? 'د. عبدالمحسن (المدير)' : 'أحمد محمد';

    let auditNotes = [];

    if (c.category !== itSelectCategory.value) {
      auditNotes.push(`تغيير التصنيف إلى ${getCategoryLabel(itSelectCategory.value)}`);
      c.category = itSelectCategory.value;
    }

    if (c.priorityLevel !== itSelectPriority.value) {
      const pLabel = itSelectPriority.value === 'high' ? 'حرج' : itSelectPriority.value === 'medium' ? 'مؤثر' : 'عادي';
      auditNotes.push(`تغيير الأولوية من ${c.priority} إلى ${pLabel}`);
      c.priority = pLabel;
      c.priorityLevel = itSelectPriority.value;
    }

    if (c.assignedTo !== itSelectAssignee.value) {
      auditNotes.push(`إسناد البلاغ إلى ${itSelectAssignee.value}`);
      c.assignedTo = itSelectAssignee.value;
    }

    if (c.statusEn !== itSelectStatus.value) {
      const statusMap = {
        NEW: 'جديد', RECEIVED: 'تم الاستلام', IN_PROGRESS: 'قيد المعالجة',
        WAITING_FOR_EMPLOYEE: 'بانتظار إفادتك', RESOLVED: 'تم الحل', CLOSED: 'مغلق'
      };
      const newStatusTxt = statusMap[itSelectStatus.value] || 'محدث';
      auditNotes.push(`تغيير الحالة من ${c.status} إلى ${newStatusTxt}`);
      c.status = newStatusTxt;
      c.statusEn = itSelectStatus.value;
    }

    if (auditNotes.length > 0) {
      c.history.push({
        time: nowStr,
        author: staffName,
        text: auditNotes.join(' | ')
      });
      c.updatedAtText = auditNotes[auditNotes.length - 1];
      saveComplaints(complaints);
      showToast('تم حفظ تعديلات البلاغ وسجل التدقيق', 'success');
      openITTicketProcessing(activeITDetailId);
    } else {
      showToast('لم يتم تغيير أي بيانات', 'info');
    }
  };

  window.setITUpdateType = function (type) {
    activeITUpdateType = type;
    document.getElementById('btnTypePublic').classList.remove('active');
    document.getElementById('btnTypeInternal').classList.remove('active');
    document.getElementById('btnTypeRequest').classList.remove('active');

    if (type === 'public') document.getElementById('btnTypePublic').classList.add('active');
    if (type === 'internal') document.getElementById('btnTypeInternal').classList.add('active');
    if (type === 'request') document.getElementById('btnTypeRequest').classList.add('active');
  };

  window.submitITUpdate = function () {
    if (!activeITDetailId) return;
    const input = document.getElementById('itUpdateTextInput');
    const text = input.value.trim();
    if (!text) {
      showToast('يرجى كتابة نص التحديث أولاً', 'warning');
      return;
    }

    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === activeITDetailId);
    if (!c) return;

    const nowStr = new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long' }) + ' - ' + new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    const staffName = currentRole === 'MANAGER' ? 'د. عبدالمحسن (المدير)' : 'أحمد محمد';

    if (activeITUpdateType === 'internal') {
      c.history.push({
        time: nowStr,
        author: `${staffName} (داخلي)`,
        text: text,
        isInternal: true
      });
      showToast('تمت إضافة ملاحظة داخلية لفريق IT', 'success');
    } else if (activeITUpdateType === 'request') {
      c.status = 'بانتظار إفادتك';
      c.statusEn = 'WAITING_FOR_EMPLOYEE';
      c.actionPrompt = text;
      c.updatedAtText = `طلب إفادة من الموظف: "${text}"`;
      c.history.push({
        time: nowStr,
        author: staffName,
        text: `طلب إفادة من الموظف: ${text}`
      });
      showToast('تم تحويل البلاغ إلى بانتظار إفادة الموظف', 'success');
    } else {
      c.updatedAtText = text;
      c.history.push({
        time: nowStr,
        author: staffName,
        text: text
      });
      showToast('تمت إضافة التحديث العام للموظف', 'success');
    }

    saveComplaints(complaints);
    input.value = '';
    openITTicketProcessing(activeITDetailId);
    updateGlobalBadges();
  };

  window.openResolutionModal = function () {
    if (!activeITDetailId) return;
    resolutionNoteInput.value = '';
    resolutionModal.classList.add('active');
  };

  window.closeResolutionModal = function () {
    resolutionModal.classList.remove('active');
  };

  window.submitITResolution = function () {
    const resText = resolutionNoteInput.value.trim();
    if (!resText) {
      showToast('يرجى تسجيل وصف الحل قبل الاعتماد', 'warning');
      return;
    }

    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === activeITDetailId);
    if (!c) return;

    const nowStr = new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long' }) + ' - ' + new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    const staffName = currentRole === 'MANAGER' ? 'د. عبدالمحسن (المدير)' : 'أحمد محمد';

    c.status = 'تم الحل';
    c.statusEn = 'RESOLVED';
    c.resolutionNote = resText;
    c.updatedAtText = `تم حل المشكلة: "${resText}". يرجى تأكيد الحل من الموظف.`;
    c.actionPrompt = `قام قسم الصحة الإلكترونية بمعالجة المشكلة: (${resText}). يرجى تأكيد الحل.`;

    c.history.push({
      time: nowStr,
      author: staffName,
      text: `تسجيل الحل النهائي: ${resText}`
    });

    saveComplaints(complaints);
    closeResolutionModal();
    showToast('تم تسجيل الحل وتوجيه البلاغ لتأكيد الموظف', 'success');
    openITTicketProcessing(activeITDetailId);
    updateGlobalBadges();
  };


  // ==================== PART 4: TRIAGE LOGIC ====================

  const triageStatTotal = document.getElementById('triageStatTotal');
  const triageStatEscalated = document.getElementById('triageStatEscalated');
  const triageStatOverdue = document.getElementById('triageStatOverdue');
  const triageStatUnassigned = document.getElementById('triageStatUnassigned');
  const escalatedItemsGrid = document.getElementById('escalatedItemsGrid');
  const triageTableBody = document.getElementById('triageTableBody');
  const triageHistoryLogBody = document.getElementById('triageHistoryLogBody');
  const lastTriageDateText = document.getElementById('lastTriageDateText');

  const overridePriorityModal = document.getElementById('overridePriorityModal');
  const overridePrioritySelect = document.getElementById('overridePrioritySelect');
  const overrideReasonInput = document.getElementById('overrideReasonInput');

  function calculatePriorityScore(c) {
    let score = 0;
    if (c.priorityLevel === 'high') score += 7;
    else if (c.priorityLevel === 'medium') score += 4;
    else score += 2;

    if (c.category === 'ehr' || c.category === 'printers') score += 4;
    else if (c.category === 'network') score += 3;
    else score += 1;

    const diffHours = (Date.now() - new Date(c.createdAtFull || Date.now()).getTime()) / (1000 * 3600);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays >= 14) score += 9;
    else if (diffDays >= 7) score += 6;
    else if (diffDays >= 3) score += 3;
    else if (diffDays >= 1) score += 1;

    if (diffDays > 5 && c.statusEn !== 'CLOSED') score += 5;
    if (c.statusEn === 'WAITING_FOR_EMPLOYEE') score += 2;

    return { score, diffDays };
  }

  window.runWeeklyTriageEngine = function () {
    const complaints = getComplaints();
    const nowStr = new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long', year: 'numeric' }) + ' - ' + new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

    let escalatedCount = 0;
    let overdueCount = 0;
    let unassignedCount = 0;

    complaints.forEach(c => {
      if (c.statusEn === 'CLOSED') return;

      const { score, diffDays } = calculatePriorityScore(c);
      c.priorityScore = score;

      if (!c.assignedTo || c.assignedTo === 'غير معين') unassignedCount++;
      if (diffDays > 5) overdueCount++;

      if (diffDays >= 7 && (c.priorityLevel === 'low' || c.priorityLevel === 'medium')) {
        const oldP = c.priority;
        c.priorityLevel = 'high';
        c.priority = 'حرج';
        c.escalatedReason = `تجاوز البلاغ ${diffDays} يوماً دون حسم (ضغط التقادم)`;
        escalatedCount++;

        c.history.push({
          time: nowStr,
          author: 'نظام الفرز الآلي (Triage Engine)',
          text: `ارتفعت الأولوية تلقائياً من ${oldP} إلى حرج بسبب ضغط تقادم العمر (${diffDays} يوماً).`
        });
      }
    });

    saveComplaints(complaints);

    const triageHistory = getTriageHistory();
    const runId = `TRIAGE-${new Date().toISOString().slice(0, 10)}`;
    const newRun = {
      triageId: runId,
      runDate: nowStr,
      reviewedCount: complaints.filter(c => c.statusEn !== 'CLOSED').length,
      escalatedCount: escalatedCount,
      overdueCount: overdueCount,
      unassignedCount: unassignedCount,
      performedBy: currentRole === 'MANAGER' ? 'د. عبدالمحسن (المدير)' : 'النظام (فرز دوري)'
    };

    triageHistory.unshift(newRun);
    saveTriageHistory(triageHistory);

    if (lastTriageDateText) lastTriageDateText.textContent = nowStr;
    showToast(`تم اكتمال الفرز الدوري: مراجعة ${newRun.reviewedCount} بلاغاً وتصعيد ${escalatedCount} بلاغات`, 'success');

    renderTriagePortal();
    updateGlobalBadges();
  };

  function renderTriagePortal() {
    const complaints = getComplaints();
    const triageHistory = getTriageHistory();
    updateGlobalBadges();

    const openComplaints = complaints.filter(c => c.statusEn !== 'CLOSED');

    openComplaints.forEach(c => {
      const { score, diffDays } = calculatePriorityScore(c);
      c.priorityScore = score;
      c.diffDays = diffDays;
    });

    openComplaints.sort((a, b) => b.priorityScore - a.priorityScore);

    const escalatedList = openComplaints.filter(c => c.escalatedReason || c.diffDays >= 7);
    const overdueCount = openComplaints.filter(c => c.diffDays > 5).length;
    const unassignedCount = openComplaints.filter(c => !c.assignedTo || c.assignedTo === 'غير معين').length;

    if (triageStatTotal) triageStatTotal.textContent = openComplaints.length;
    if (triageStatEscalated) triageStatEscalated.textContent = escalatedList.length;
    if (triageStatOverdue) triageStatOverdue.textContent = overdueCount;
    if (triageStatUnassigned) triageStatUnassigned.textContent = unassignedCount;

    if (escalatedItemsGrid) {
      escalatedItemsGrid.innerHTML = '';
      if (escalatedList.length === 0) {
        escalatedItemsGrid.innerHTML = '<div style="font-size:0.85rem; color:var(--text-dim);">جميع البلاغات مستقرة ولا توجد بلاغات ارتفعت أولويتها بسبب التقادم.</div>';
      } else {
        escalatedList.forEach(c => {
          const item = document.createElement('div');
          item.className = 'attention-card-item';
          item.style.borderColor = 'rgba(217, 119, 6, 0.4)';
          item.style.borderRightColor = 'var(--accent-amber)';
          item.onclick = () => openITTicketProcessing(c.complaintId);

          item.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="attention-ticket-id" style="color:var(--accent-amber);">${c.complaintId}</span>
              <span class="priority-badge priority-${c.priorityLevel || 'high'}">${c.priority} ↑</span>
            </div>
            <div class="attention-item-title">${c.title}</div>
            <div class="escalation-reason-tag" style="margin-top:4px;">
              ${c.escalatedReason || `مفتوح منذ ${c.diffDays} يوماً`}
            </div>
          `;
          escalatedItemsGrid.appendChild(item);
        });
      }
    }

    if (triageTableBody) {
      triageTableBody.innerHTML = '';
      if (openComplaints.length === 0) {
        triageTableBody.innerHTML = `
          <tr>
            <td colspan="8" style="text-align: center; color: var(--text-dim); padding: 30px;">
              لا توجد بلاغات مفتوحة في قائمة الفرز حالياً.
            </td>
          </tr>
        `;
      } else {
        openComplaints.forEach((c, index) => {
          const tr = document.createElement('tr');
          tr.onclick = () => openITTicketProcessing(c.complaintId);

          let scoreClass = 'score-low';
          if (c.priorityScore >= 14) scoreClass = 'score-critical';
          else if (c.priorityScore >= 10) scoreClass = 'score-high';
          else if (c.priorityScore >= 6) scoreClass = 'score-medium';

          let slaBadge = `<span class="aging-alert-badge aging-ok">عادي (${c.diffDays}d)</span>`;
          if (c.diffDays > 5) slaBadge = `<span class="aging-alert-badge aging-breached">متأخر (+${c.diffDays - 5} أيام)</span>`;
          else if (c.diffDays >= 3) slaBadge = `<span class="aging-alert-badge aging-warning">متابعة (${c.diffDays} أيام)</span>`;

          tr.innerHTML = `
            <td><span class="rank-num-badge">#${index + 1}</span></td>
            <td><span class="table-ticket-id">${c.complaintId}</span></td>
            <td style="font-weight: 800; max-width: 220px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${c.title}</td>
            <td><span class="priority-badge priority-${c.priorityLevel || 'low'}">${c.priority}</span></td>
            <td><span class="score-badge ${scoreClass}">${c.priorityScore} نقطة</span></td>
            <td>${slaBadge}</td>
            <td><span class="table-assignee-tag">${c.assignedTo || 'غير معين'}</span></td>
            <td>
              <button class="btn-secondary-glass" style="padding: 4px 10px; font-size: 0.75rem;" onclick="event.stopPropagation(); openOverridePriorityModal('${c.complaintId}')">
                تعديل يدوي
              </button>
            </td>
          `;
          triageTableBody.appendChild(tr);
        });
      }
    }

    if (triageHistoryLogBody) {
      triageHistoryLogBody.innerHTML = '';
      triageHistory.forEach(log => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td style="font-family:var(--font-numeric); font-weight:800; color:var(--primary-700);">${log.triageId}</td>
          <td>${log.runDate}</td>
          <td><strong>${log.reviewedCount}</strong> بلاغاً</td>
          <td><span style="color:var(--accent-amber); font-weight:800;">${log.escalatedCount} بلاغات</span></td>
          <td><span style="color:var(--accent-rose); font-weight:800;">${log.overdueCount} بلاغات</span></td>
          <td>${log.unassignedCount} بلاغات</td>
          <td><span class="table-assignee-tag">${log.performedBy}</span></td>
        `;
        triageHistoryLogBody.appendChild(tr);
      });
    }
  }

  window.openOverridePriorityModal = function (ticketId) {
    activeOverrideTicketId = ticketId;
    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === ticketId);
    if (!c) return;

    if (overridePrioritySelect) overridePrioritySelect.value = c.priorityLevel || 'high';
    if (overrideReasonInput) overrideReasonInput.value = '';
    if (overridePriorityModal) overridePriorityModal.classList.add('active');
  };

  window.closeOverridePriorityModal = function () {
    if (overridePriorityModal) overridePriorityModal.classList.remove('active');
  };

  window.submitPriorityOverride = function () {
    const reason = overrideReasonInput ? overrideReasonInput.value.trim() : '';
    if (!reason) {
      showToast('يرجى إدخال سبب التعديل اليدوي للأولوية', 'warning');
      return;
    }

    const complaints = getComplaints();
    const c = complaints.find(item => item.complaintId === activeOverrideTicketId);
    if (!c) return;

    const newLevel = overridePrioritySelect ? overridePrioritySelect.value : 'high';
    const pLabel = newLevel === 'high' ? 'حرج' : newLevel === 'medium' ? 'مؤثر' : 'عادي';
    const oldLabel = c.priority;
    const nowStr = new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long' }) + ' - ' + new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

    c.priorityLevel = newLevel;
    c.priority = pLabel;
    c.updatedAtText = `تم تعديل الأولوية يدويًا إلى ${pLabel}: "${reason}"`;
    c.history.push({
      time: nowStr,
      author: 'د. عبدالمحسن (المدير)',
      text: `تعديل أولوية يدوي من ${oldLabel} إلى ${pLabel}. السبب: ${reason}`
    });

    saveComplaints(complaints);
    closeOverridePriorityModal();
    showToast('تم حفظ التعديل اليدوي للأولوية وسجل التدقيق', 'success');
    renderTriagePortal();
    updateGlobalBadges();
  };


  // ==================== PART 5: REPORTS & ANALYTICS LOGIC ====================

  const rptTotalComplaints = document.getElementById('rptTotalComplaints');
  const rptResolvedComplaints = document.getElementById('rptResolvedComplaints');
  const rptActiveComplaints = document.getElementById('rptActiveComplaints');
  const rptSlaBreached = document.getElementById('rptSlaBreached');
  const rptAvgResolutionTime = document.getElementById('rptAvgResolutionTime');
  const rptSlaCompliance = document.getElementById('rptSlaCompliance');
  const exportReportModal = document.getElementById('exportReportModal');

  const reportTimeRange = document.getElementById('reportTimeRange');
  const reportDepartmentFilter = document.getElementById('reportDepartmentFilter');

  function renderReportsAnalyticsPortal() {
    const complaints = getComplaints();
    updateGlobalBadges();

    const rangeVal = reportTimeRange ? reportTimeRange.value : 'THIS_MONTH';
    const deptVal = reportDepartmentFilter ? reportDepartmentFilter.value : 'ALL';

    let totalVal = 247;
    let resolvedVal = 198;
    let activeVal = 31;
    let breachedVal = 18;

    if (rangeVal === 'THIS_WEEK') {
      totalVal = 58; resolvedVal = 46; activeVal = 8; breachedVal = 4;
    } else if (rangeVal === 'LAST_30_DAYS') {
      totalVal = 247; resolvedVal = 198; activeVal = 31; breachedVal = 18;
    } else if (rangeVal === 'LAST_QUARTER') {
      totalVal = 712; resolvedVal = 590; activeVal = 82; breachedVal = 40;
    }

    if (deptVal !== 'ALL') {
      totalVal = Math.round(totalVal * 0.28);
      resolvedVal = Math.round(resolvedVal * 0.28);
      activeVal = Math.round(activeVal * 0.25);
      breachedVal = Math.round(breachedVal * 0.25);
    }

    if (rptTotalComplaints) rptTotalComplaints.textContent = totalVal;
    if (rptResolvedComplaints) rptResolvedComplaints.textContent = resolvedVal;
    if (rptActiveComplaints) rptActiveComplaints.textContent = activeVal;
    if (rptSlaBreached) rptSlaBreached.textContent = breachedVal;
    if (rptAvgResolutionTime) rptAvgResolutionTime.textContent = '2.4 يوم';
    if (rptSlaCompliance) rptSlaCompliance.textContent = '91%';
  }

  [reportTimeRange, reportDepartmentFilter].forEach(elem => {
    if (elem) elem.addEventListener('change', renderReportsAnalyticsPortal);
  });

  window.openExportReportModal = function () {
    if (exportReportModal) exportReportModal.classList.add('active');
  };

  window.closeExportReportModal = function () {
    if (exportReportModal) exportReportModal.classList.remove('active');
  };

  window.triggerPDFDownload = function () {
    showToast('جاري توليد ملف PDF للتقرير الشامل...', 'info');
    setTimeout(() => {
      closeExportReportModal();
      showToast('تمت طباعة/تصدير تقرير الصحة الإلكترونية (PDF) بنجاح', 'success');
      window.print();
    }, 800);
  };

  window.exportCSVData = function () {
    const complaints = getComplaints();
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "رقم البلاغ,عنوان المشكلة,القسم,صاحب البلاغ,الحالة,الأولوية,المسؤول,تاريخ الإرسال\n";

    complaints.forEach(c => {
      const row = `"${c.complaintId}","${c.title.replace(/"/g, '""')}","${c.departmentName}","${c.employeeName}","${c.status}","${c.priority}","${c.assignedTo}","${c.createdAt}"`;
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `health_it_complaints_report_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('تم تحميل بيانات البلاغات بصيغة CSV بنجاح', 'success');
  };

  // Initial Auto-Execution based on page
  if (isEmployeePage) {
    switchTab('1');
  } else if (isAdminPage) {
    switchTab('3');
  }

  updateGlobalBadges();

});
