/* =================================
   SEARCH AND FILTER
================================= */

const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");

const companyCards =
    document.querySelectorAll(".company-card");

const noResults =
    document.getElementById("noResults");


function filterCompanies() {

    const searchValue =
        searchInput.value.toLowerCase();

    const locationValue =
        locationFilter.value;

    let visibleCards = 0;


    companyCards.forEach(card => {

        const company =
            card.dataset.company.toLowerCase();

        const role =
            card.dataset.role.toLowerCase();

        const location =
            card.dataset.location;


        const matchesSearch =
            company.includes(searchValue) ||
            role.includes(searchValue);


        const matchesLocation =
            locationValue === "all" ||
            location === locationValue;


        if (matchesSearch && matchesLocation) {

            card.style.display = "block";

            visibleCards++;

        } else {

            card.style.display = "none";

        }

    });


    if (visibleCards === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }
}


searchInput.addEventListener(
    "input",
    filterCompanies
);

locationFilter.addEventListener(
    "change",
    filterCompanies
);


/* =================================
   SAVE JOB
================================= */

const saveButtons =
    document.querySelectorAll(".save-btn");


saveButtons.forEach(button => {

    button.addEventListener("click", function () {

        this.classList.toggle("saved");

        if (this.classList.contains("saved")) {

            this.innerHTML = "♥";

        } else {

            this.innerHTML = "♡";

        }

    });

});


/* =================================
   APPLY JOB
================================= */

function applyJob(companyName) {

    let applications =
        JSON.parse(
            localStorage.getItem("applications")
        ) || [];


    const alreadyApplied =
        applications.some(
            application =>
                application.company === companyName
        );


    if (alreadyApplied) {

        alert(
            `You have already applied to ${companyName}.`
        );

        return;
    }


    const application = {

        company: companyName,

        role: "Software Engineer",

        status: "Applied",

        date: new Date().toLocaleDateString()

    };


    applications.push(application);


    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );


    alert(
        `Application submitted successfully to ${companyName}!`
    );

}


/* =================================
   ELIGIBILITY CHECKER
================================= */

function checkEligibility() {

    const cgpa =
        parseFloat(
            document.getElementById("cgpa").value
        );


    const backlogs =
        parseInt(
            document.getElementById("backlogs").value
        );


    const result =
        document.getElementById(
            "eligibilityResult"
        );


    if (isNaN(cgpa) || isNaN(backlogs)) {

        result.className =
            "eligibility-result not-eligible";

        result.style.display = "block";

        result.innerHTML =
            "⚠️ Please enter both CGPA and backlog details.";

        return;
    }


    if (cgpa >= 6.0 && backlogs === 0) {

        result.className =
            "eligibility-result eligible";

        result.innerHTML =
            "✅ You are eligible for companies requiring CGPA 6.0+ with no active backlogs.";

    } else {

        result.className =
            "eligibility-result not-eligible";

        result.innerHTML =
            "❌ You currently do not meet the basic eligibility criteria.";

    }

}


/* =================================
   DARK MODE
================================= */

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");


    if (
        document.body.classList.contains("dark")
    ) {

        themeBtn.innerHTML = "☀️";

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        themeBtn.innerHTML = "🌙";

        localStorage.setItem(
            "theme",
            "light"
        );

    }

});


/* =================================
   LOAD SAVED THEME
================================= */

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.innerHTML = "☀️";

}