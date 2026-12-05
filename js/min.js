
class Student {
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {
        this.name = name.trim();

        if (!this.name) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    set subject1(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("من فضلك أدخل درجة المادة الأولى");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و 100");
        }

        this.#subject1 = grade;
    }

    get subject1() {
        return this.#subject1;
    }

    set subject2(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("من فضلك أدخل درجة المادة الثانية");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و 100");
        }

        this.#subject2 = grade;
    }

    get subject2() {
        return this.#subject2;
    }

    set subject3(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("من فضلك أدخل درجة المادة الثالثة");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و 100");
        }

        this.#subject3 = grade;
    }

    get subject3() {
        return this.#subject3;
    }

    set attendance(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("من فضلك أدخل نسبة الحضور");
        }

        const percentage = Number(value);

        if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }

        this.#attendance = percentage;
    }

    get attendance() {
        return this.#attendance;
    }

    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }
}

const studentsList = [];

const studentName = document.getElementById("studentName");
const subject1 = document.getElementById("subject1");
const subject2 = document.getElementById("subject2");
const subject3 = document.getElementById("subject3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudent");
const graceCommitteeBtn = document.getElementById("graceCommittee");

const errorMessage = document.getElementById("errorMessage");
const studentsContainer = document.getElementById("studentsContainer");
const reportContainer = document.getElementById("reportContainer");

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

function clearInputs() {
    studentName.value = "";
    subject1.value = "";
    subject2.value = "";
    subject3.value = "";
    attendance.value = "";
}

function displayStudents() {
    studentsContainer.innerHTML = studentsList.map((student, index) => `
        <div class="student-item">
            <div>
                <span class="student-name">${index + 1}. ${escapeHTML(student.name)}</span>
                <div class="text-muted mt-2">
                    نسبة الحضور: ${student.attendance}%
                </div>
            </div>

            <div class="student-average">
                المتوسط: ${student.average.toFixed(2)}
            </div>
        </div>
    `).join("");
}

addStudentBtn.addEventListener("click", function() {
    try {
        errorMessage.textContent = "";
        errorMessage.classList.add("d-none");

        const student = new Student(
            studentName.value,
            subject1.value,
            subject2.value,
            subject3.value,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();

        clearInputs();

        reportContainer.innerHTML = `
            <p class="empty-message">تمت إضافة طالب جديد، اضغط على تفعيل لجنة الرأفة لتحديث التقرير</p>
        `;

    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.remove("d-none");
    }
});

graceCommitteeBtn.addEventListener("click", function() {

    const strugglingStudents = studentsList.filter(student => {
        return student.average >= 40 && student.average <= 49;
    });

    const studentsAfterGrace = strugglingStudents.map(student => {
        return {
            name: student.name,
            average: student.average + 5
        };
    });

    if (studentsAfterGrace.length === 0) {
        reportContainer.innerHTML = `
            <div class="alert alert-warning mb-0">
                لا يوجد طلاب متعثرون يستحقون الرأفة حالياً.
            </div>
        `;

        return;
    }

    const totalAverage = studentsAfterGrace.reduce((total, student) => {
        return total + student.average;
    }, 0);

    const generalAverage = totalAverage / studentsAfterGrace.length;

    const studentsHTML = studentsAfterGrace.map((student, index) => `
        <div class="report-item">
            <h5>${index + 1}. ${escapeHTML(student.name)}</h5>
            <p class="mb-0">
                المتوسط بعد إضافة درجات الرأفة:
                <strong>${student.average.toFixed(2)}</strong>
            </p>
        </div>
    `).join("");

    reportContainer.innerHTML = `
        <div class="alert alert-success">
            تم تفعيل لجنة الرأفة بنجاح.
        </div>

        <h5 class="mb-3">الطلاب المتعثرون:</h5>

        ${studentsHTML}

        <div class="report-summary">
            <h4>التقرير النهائي</h4>

            <p>
                عدد الطلاب المتعثرين:
                <strong>${studentsAfterGrace.length}</strong>
            </p>

            <p class="mb-0">
                المتوسط العام بعد الرأفة:
                <strong>${generalAverage.toFixed(2)}</strong>
            </p>
        </div>
    `;
});
