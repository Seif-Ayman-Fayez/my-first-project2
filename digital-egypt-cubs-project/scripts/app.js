// ==========================================================================
// 1. تعريف الثوابت وتثبيت تاريخ اليوم الحالي للمشروع
// ==========================================================================
const TODAY = new Date("2026-07-04"); 
const MS_IN_A_DAY = 24 * 60 * 60 * 1000; 

// ==========================================================================
// 2. المصفوفات المتوازية (Parallel Arrays)
// ==========================================================================
const courseNames = [
    "Frontend Development", 
    "Advanced JavaScript Logic", 
    "Backend Systems", 
    "UI/UX Layout Systems",
    "Data Science Essentials",
    "Cybersecurity Basics"
];

const courseStatuses = [
    "Open Now", 
    "Coming Soon", 
    "Closed", 
    "Open Soon",
    "New Track",
    "Launching Soon"
];

const courseLaunchDates = [
    "2026-07-04", 
    "2026-08-15", 
    "2026-05-01", 
    "2026-07-20", 
    "2026-09-10",
    "2026-10-05"
];

// ==========================================================================
// 3. الدوال البرمجية الحسابية
// ==========================================================================

function daysLeft(launchDateStr) {
    const launchDate = new Date(launchDateStr);
    const timeDiff = launchDate.getTime() - TODAY.getTime();
    return Math.ceil(timeDiff / MS_IN_A_DAY);
}

function daysLabel(daysCount) {
    if (daysCount > 0) {
        return `متبقي ${daysCount} يوم على البدء`;
    } else if (daysCount === 0) {
        return "🔥 ينطلق اليوم!";
    } else {
        return `بدأ بالفعل منذ ${Math.abs(daysCount)} يوم`;
    }
}

function filterByStatus(statusStr) {
    const filteredCourses = [];
    for (let i = 0; i < courseStatuses.length; i++) {
        if (courseStatuses[i] === statusStr) {
            filteredCourses.push(courseNames[i]);
        }
    }
    return filteredCourses;
}

// ==========================================================================
// 4. دالة التحديث الذكي (تشتغل فوراً وتشتغل عند الضغط)
// ==========================================================================
function updateCalculations() {
    const outputs = document.querySelectorAll(".days-left-output");
    
    // تأكد أولاً أن المتصفح وجد العناصر فعلاً قبل التبديل لعدم حدوث خطأ
    if (outputs.length > 0) {
        outputs.forEach((output, index) => {
            if (courseLaunchDates[index]) {
                const days = daysLeft(courseLaunchDates[index]);
                output.textContent = daysLabel(days); 
            }
        });
    }
}

// تشغيل التحديث فوراً عند تحميل الصفحة
updateCalculations();

function restoreRegistrationState() {
    const savedName = localStorage.getItem("registrationName");
    const savedSubtitle = localStorage.getItem("registrationSubtitle");

    if (savedName && heroTitle) {
        heroTitle.textContent = `Welcome, ${savedName}`;
    }
    if (savedSubtitle && heroSubtitle) {
        heroSubtitle.textContent = savedSubtitle;
    }
    if (savedName && fullNameInput) {
        fullNameInput.value = savedName;
    }
}

// أمان إضافي: بمجرد أن يضغط المستخدم على أي <details> (Days Left)، يتم التحديث فوراً
document.querySelectorAll("details").forEach((detail) => {
    detail.addEventListener("toggle", () => {
        if (detail.open) {
            updateCalculations();
        }
    });
});

const registrationForm = document.getElementById("registration-form");
const fullNameInput = document.getElementById("fullName");
const heroTitle = document.getElementById("hero-title");
const heroSubtitle = document.getElementById("hero-subtitle");

restoreRegistrationState();

registrationForm?.addEventListener("submit", (event) => {
    if (!registrationForm.checkValidity()) {
        event.preventDefault();
        registrationForm.reportValidity();
        return;
    }

    event.preventDefault();
    const name = fullNameInput?.value.trim();
    if (name && heroTitle) {
        heroTitle.textContent = `Welcome, ${name}`;
    }
    if (name && heroSubtitle) {
        const subtitleText = "Your learning journey starts here. Explore the roadmap and courses below.";
        heroSubtitle.textContent = subtitleText;
        localStorage.setItem("registrationSubtitle", subtitleText);
    }
    if (name) {
        localStorage.setItem("registrationName", name);
    }
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
});

// ==========================================================================
// 5. مخرجات الـ Console المطلوبة للتأكد
// ==========================================================================
console.log("%c--- All Courses List ---", "color: blue; font-weight: bold;");
for (let i = 0; i < courseNames.length; i++) {
    const days = daysLeft(courseLaunchDates[i]);
    console.log(`Course: ${courseNames[i]} | Status: ${courseStatuses[i]} | ${daysLabel(days)}`);
}

console.log("%c--- Open Now Filter Output ---", "color: green; font-weight: bold;");
console.log("Filtered Result:", filterByStatus("Open Now"));