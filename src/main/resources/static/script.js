
// ==========================================
// CAREERPATH - COMPLETE FRONTEND JAVASCRIPT
// ==========================================

const API_BASE_URL = "http://localhost:8080";

// ==========================================
// GLOBAL VARIABLES
// ==========================================

let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || null;

let allSkills = [];
let selectedSkills = [];
let allCareers = [];
let currentRecommendations = [];
let currentCareer = null;
let selectedResourceSkill = null;

// ==========================================
// COMMON HELPER FUNCTIONS
// ==========================================

function getElement(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const element = getElement(id);

    if (element) {
        element.textContent = value ?? "";
    }
}

function setMessage(id, message, type = "") {
    const element = getElement(id);

    if (!element) return;

    element.textContent = message;
    element.className = "message";

    if (type) {
        element.classList.add(type);
    }
}

function createElement(tag, className = "", text = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined && text !== null) {
        element.textContent = text;
    }

    return element;
}

function getUserId() {
    return loggedInUser?.id;
}

function proficiencyLabel(level) {
    const labels = {
        1: "Beginner",
        2: "Basic",
        3: "Intermediate",
        4: "Advanced",
        5: "Expert"
    };

    return labels[Number(level)] || "Not specified";
}

function getCareerId(career) {
    return career?.careerId ?? career?.id;
}

function getCareerName(career) {
    return career?.name ||
        career?.title ||
        career?.careerName ||
        "Career";
}

function getSkillName(skill) {
    return skill?.name ||
        skill?.skillName ||
        "Skill";
}

function getPercentage(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
        return 0;
    }

    return Math.max(
        0,
        Math.min(100, Math.round(number)));
    }

// ==========================================
// API REQUEST FUNCTION
// ==========================================

async function apiRequest(url, options = {}) {

    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    const responseText = await response.text();

    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = responseText;
        }
    }

    if (!response.ok) {

        let errorMessage = "Something went wrong.";

        if (typeof data === "string" && data.trim()) {
            errorMessage = data;
        } else if (data?.message) {
            errorMessage = data.message;
        } else if (data?.error) {
            errorMessage = data.error;
        }

        throw new Error(errorMessage);
    }

    return data;
}

// ==========================================
// PAGE NAVIGATION
// ==========================================

const pageIds = [
    "loginPage",
    "signupPage",
    "suggestionPage",
    "recommendationsPage",
    "skillGapPage",
    "resourcesPage",
    "dashboardPage"
];

function showPage(pageId) {

    pageIds.forEach(id => {

        const page = getElement(id);

        if (page) {
            page.classList.add("hidden");
        }

    });

    const selectedPage = getElement(pageId);

    if (!selectedPage) {
        console.error("Page not found:", pageId);
        return;
    }

    selectedPage.classList.remove("hidden");

    const mainNav = getElement("mainNav");

    if (mainNav) {
        mainNav.classList.toggle(
            "hidden",
            !loggedInUser ||
            pageId === "loginPage" ||
            pageId === "signupPage"
        );
    }

    // Load page data
    if (pageId === "dashboardPage" && loggedInUser) {
        loadDashboard();
    }

    if (pageId === "suggestionPage" && loggedInUser) {
        loadSkills();
    }

    if (pageId === "recommendationsPage" && loggedInUser) {
        loadRecommendations();
    }
}

// ==========================================
// GOOGLE LOGIN / SIGNUP BUTTONS
// ==========================================

// These buttons are visual placeholders.
// Real Google authentication requires OAuth configuration.

function handleGoogleLogin() {
    alert(
        "Google Sign-In is not configured yet. Please use email and password."
    );
}

function handleGoogleSignup() {
    alert(
        "Google Sign-Up is not configured yet. Please use email and password."
    );
}

// ==========================================
// SIGNUP
// ==========================================

async function signup(event) {

    event.preventDefault();

    const name = getElement("signupName").value.trim();
    const email = getElement("signupEmail").value.trim();
    const password = getElement("signupPassword").value;

    if (!name || !email || !password) {
        setMessage(
            "signupMessage",
            "Please fill in all fields.",
            "error"
        );
        return;
    }

    if (password.length < 6) {
        setMessage(
            "signupMessage",
            "Password must contain at least 6 characters.",
            "error"
        );
        return;
    }

    const submitButton = getElement("signupForm")
        ?.querySelector('button[type="submit"]');

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Creating account...";
    }

    setMessage("signupMessage", "Creating your account...");

    try {

        await apiRequest("/api/users/signup", {
            method: "POST",

            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        setMessage(
            "signupMessage",
            "Account created successfully! Please log in.",
            "success"
        );

        getElement("signupForm").reset();

        setTimeout(() => {

            showPage("loginPage");

            const loginEmail = getElement("loginEmail");

            if (loginEmail) {
                loginEmail.value = email;
            }

        }, 1200);

    } catch (error) {

        setMessage(
            "signupMessage",
            error.message,
            "error"
        );

    } finally {

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Create Account →";
        }

    }
}

// ==========================================
// LOGIN
// ==========================================

async function login(event) {

    event.preventDefault();

    const email = getElement("loginEmail").value.trim();
    const password = getElement("loginPassword").value;

    if (!email || !password) {
        setMessage(
            "loginMessage",
            "Please enter your email and password.",
            "error"
        );
        return;
    }

    const submitButton = getElement("loginForm")
        ?.querySelector('button[type="submit"]');

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Signing in...";
    }

    setMessage("loginMessage", "Checking your details...");

    try {

        const user = await apiRequest("/api/users/login", {
            method: "POST",

            body: JSON.stringify({
                email,
                password
            })
        });

        if (!user || !user.id) {
            throw new Error(
                "Login response did not contain a valid user ID."
            );
        }

        loggedInUser = user;

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(loggedInUser)
        );

        getElement("loginForm").reset();

        showPage("dashboardPage");

    } catch (error) {

        setMessage(
            "loginMessage",
            error.message,
            "error"
        );

    } finally {

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Sign In →";
        }

    }
}

// ==========================================
// LOGOUT
// ==========================================

function logout() {

    loggedInUser = null;

    allSkills = [];
    selectedSkills = [];
    allCareers = [];
    currentRecommendations = [];
    currentCareer = null;
    selectedResourceSkill = null;

    localStorage.removeItem("loggedInUser");

    showPage("loginPage");

    setMessage(
        "loginMessage",
        "You have logged out successfully.",
        "success"
    );
}

// ==========================================
// LOAD AVAILABLE SKILLS
// ==========================================

async function loadSkills() {

    if (!getUserId()) return;

    const container = getElement("skillsContainer");

    if (!container) return;

    container.replaceChildren(
        createElement("p", "muted", "Loading skills...")
    );

    try {

        const skillsData = await apiRequest("/api/skills");

        allSkills = Array.isArray(skillsData)
            ? skillsData
            : [];

        const userSkillsData = await apiRequest(
            `/api/user-skills/user/${getUserId()}`
        );

        const userSkills = Array.isArray(userSkillsData)
            ? userSkillsData
            : [];

        selectedSkills = userSkills.map(userSkill => ({
            skillId: Number(userSkill.skillId),
            proficiency: Number(userSkill.proficiency)
        }));

        renderSkills();

    } catch (error) {

        container.replaceChildren(
            createElement("p", "message error", error.message)
        );

    }
}

// ==========================================
// RENDER SKILLS
// ==========================================

function renderSkills() {

    const container = getElement("skillsContainer");

    if (!container) return;

    container.replaceChildren();

    if (allSkills.length === 0) {

        container.appendChild(
            createElement("p", "muted", "No skills available.")
        );

        updateSelectedSkillCount();
        return;
    }

    allSkills.forEach(skill => {

        const skillId = Number(skill.id);

        const savedSkill = selectedSkills.find(
            item => item.skillId === skillId
        );

        const card = createElement("div", "skill-card");

        if (savedSkill) {
            card.classList.add("selected");
        }

        const top = createElement("div", "skill-card-top");

        const checkbox = createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = Boolean(savedSkill);

        checkbox.setAttribute(
            "aria-label",
            `Select ${getSkillName(skill)}`
        );

        const details = createElement("div");

        details.appendChild(
            createElement(
                "div",
                "skill-name",
                getSkillName(skill)
            )
        );

        details.appendChild(
            createElement(
                "div",
                "skill-category",
                skill.category || "General"
            )
        );

        top.append(checkbox, details);

        const proficiencySelect = createElement("select");

        const levels = [
            [1, "Beginner"],
            [2, "Basic"],
            [3, "Intermediate"],
            [4, "Advanced"],
            [5, "Expert"]
        ];

        levels.forEach(([value, label]) => {

            const option = createElement(
                "option",
                "",
                label
            );

            option.value = value;

            proficiencySelect.appendChild(option);

        });

        proficiencySelect.value = savedSkill
            ? savedSkill.proficiency
            : 3;

        proficiencySelect.disabled = !savedSkill;

        checkbox.addEventListener("change", () => {

            if (checkbox.checked) {

                selectedSkills.push({
                    skillId,
                    proficiency: Number(proficiencySelect.value)
                });

                proficiencySelect.disabled = false;
                card.classList.add("selected");

            } else {

                selectedSkills = selectedSkills.filter(
                    item => item.skillId !== skillId
                );

                proficiencySelect.disabled = true;
                card.classList.remove("selected");

            }

            updateSelectedSkillCount();

        });

        proficiencySelect.addEventListener("change", () => {

            const selected = selectedSkills.find(
                item => item.skillId === skillId
            );

            if (selected) {
                selected.proficiency = Number(
                    proficiencySelect.value
                );
            }

        });

        card.append(top, proficiencySelect);

        container.appendChild(card);

    });

    updateSelectedSkillCount();
}

// ==========================================
// SELECTED SKILL COUNT
// ==========================================

function updateSelectedSkillCount() {

    setText(
        "selectedSkillCount",
        `${selectedSkills.length} selected`
    );

}

// ==========================================
// SAVE SELECTED SKILLS
// ==========================================

async function saveSelectedSkills() {

    if (!getUserId()) {
        setMessage(
            "skillsMessage",
            "Please log in first.",
            "error"
        );
        return;
    }

    const button = getElement("saveSkillsBtn");

    if (button) {
        button.disabled = true;
        button.textContent = "Saving...";
    }

    setMessage("skillsMessage", "Saving your skills...");

    try {

        // Delete previously saved skills.
        await apiRequest(
            `/api/user-skills/user/${getUserId()}`,
            {
                method: "DELETE"
            }
        );

        // Save the newly selected skills.
        for (const skill of selectedSkills) {

            await apiRequest("/api/user-skills", {
                method: "POST",

                body: JSON.stringify({
                    userId: Number(getUserId()),
                    skillId: Number(skill.skillId),
                    proficiency: Number(skill.proficiency)
                })
            });

        }

        // Show success message.
        setMessage(
            "skillsMessage",
            "Skills saved successfully! Generating your career matches...",
            "success"
        );

        // Automatically open the Careers page.
        showPage("recommendationsPage");

    } catch (error) {

        setMessage(
            "skillsMessage",
            error.message,
            "error"
        );

    } finally {

        if (button) {
            button.disabled = false;
            button.textContent = "Save my skills";
        }

    }
}

// ==========================================
// LOAD CAREERS
// ==========================================

async function loadCareers() {

    const careersData = await apiRequest("/api/careers");

    allCareers = Array.isArray(careersData)
        ? careersData
        : [];

    return allCareers;
}

// ==========================================
// LOAD RECOMMENDATIONS
// ==========================================

async function loadRecommendations() {

    if (!getUserId()) return;

    const container = getElement("recommendationsContainer");

    if (!container) return;

    container.replaceChildren(
        createElement(
            "p",
            "muted",
            "Loading recommendations..."
        )
    );

    try {

        const [recommendationData, careersData] =
            await Promise.all([

                apiRequest(
                    `/api/recommendations/generate/${getUserId()}`
                ),

                loadCareers()

            ]);

        currentRecommendations = Array.isArray(recommendationData)
            ? recommendationData
            : [];

        allCareers = Array.isArray(careersData)
            ? careersData
            : allCareers;

        renderRecommendations();

    } catch (error) {

        container.replaceChildren(
            createElement(
                "p",
                "message error",
                error.message
            )
        );

    }
}

// ==========================================
// CREATE CAREER CARD
// ==========================================

function createCareerCard(recommendation) {

    const careerId = getCareerId(recommendation);

    const career = allCareers.find(
        item => Number(item.id) === Number(careerId)
    );

    const careerName = career
        ? getCareerName(career)
        : recommendation.careerName || "Career";

    const description = career?.description
        || recommendation.description
        || "Explore this career path and develop the skills required.";

    const percentage = getPercentage(
        recommendation.matchPercentage ??
        recommendation.match ??
        recommendation.matchScore
    );

    const card = createElement(
        "article",
        "career-card"
    );

    card.appendChild(
        createElement("h3", "", careerName)
    );

    card.appendChild(
        createElement("p", "", description)
    );

    const matchRow = createElement("div", "match-row");

    matchRow.append(
        createElement("span", "","Your skill match"),
        createElement("strong", "", ` ${percentage}%`)
    );

    const track = createElement("div", "progress-track");

    const fill = createElement("div", "progress-fill");

    fill.style.width = `${percentage}%`;

    track.appendChild(fill);

    const button = createElement(
        "button",
        "primary-btn",
        "View Skill Gap"
    );

    button.type = "button";

    button.addEventListener("click", () => {

        openSkillGap(careerId, careerName);

    });

    card.append(
        matchRow,
        track,
        button
    );

    return card;
}

// ==========================================
// RENDER RECOMMENDATIONS
// ==========================================

function renderRecommendations() {

    const container = getElement(
        "recommendationsContainer"
    );

    if (!container) return;

    container.replaceChildren();

    if (currentRecommendations.length === 0) {

        container.appendChild(
            createElement(
                "p",
                "muted",
                "No recommendations available. Add your skills first."
            )
        );

        return;
    }

    currentRecommendations.forEach(recommendation => {

        container.appendChild(
            createCareerCard(recommendation)
        );

    });
}

// ==========================================
// LOAD DASHBOARD
// ==========================================

async function loadDashboard() {

    if (!getUserId()) return;

    setText(
        "dashboardGreeting",
        `Welcome, ${loggedInUser.name || "User"}`
    );

    setText("dashboardSkillCount", "...");
    setText("dashboardCareerCount", "...");

    const skillsContainer = getElement("dashboardSkills");

    const recommendationsContainer = getElement(
        "dashboardRecommendations"
    );

    if (skillsContainer) {
        skillsContainer.replaceChildren(
            createElement(
                "p",
                "muted",
                "Loading your skills..."
            )
        );
    }

    if (recommendationsContainer) {
        recommendationsContainer.replaceChildren(
            createElement(
                "p",
                "muted",
                "Loading recommendations..."
            )
        );
    }

    try {

        const [
            userSkillsData,
            skillsData,
            recommendationData,
            careersData
        ] = await Promise.all([

            apiRequest(
                `/api/user-skills/user/${getUserId()}`
            ),

            apiRequest("/api/skills"),

            apiRequest(
                `/api/recommendations/generate/${getUserId()}`
            ),

            loadCareers()

        ]);

        const userSkills = Array.isArray(userSkillsData)
            ? userSkillsData
            : [];

        const skills = Array.isArray(skillsData)
            ? skillsData
            : [];

        currentRecommendations = Array.isArray(recommendationData)
            ? recommendationData
            : [];

        allCareers = Array.isArray(careersData)
            ? careersData
            : allCareers;

        setText(
            "dashboardSkillCount",
            userSkills.length
        );

        setText(
            "dashboardCareerCount",
            currentRecommendations.length
        );

        setText(
            "dashboardProfileStatus",
            "Active"
        );

        renderDashboardSkills(
            userSkills,
            skills
        );

        renderDashboardRecommendations();

    } catch (error) {

        if (skillsContainer) {
            skillsContainer.replaceChildren(
                createElement(
                    "p",
                    "message error",
                    error.message
                )
            );
        }

        if (recommendationsContainer) {
            recommendationsContainer.replaceChildren(
                createElement(
                    "p",
                    "message error",
                    error.message
                )
            );
        }

        setText("dashboardSkillCount", "—");
        setText("dashboardCareerCount", "—");

    }
}

// ==========================================
// RENDER DASHBOARD SKILLS
// ==========================================

function renderDashboardSkills(userSkills, skills) {

    const container = getElement("dashboardSkills");

    if (!container) return;

    container.replaceChildren();

    if (userSkills.length === 0) {

        container.appendChild(
            createElement(
                "p",
                "muted",
                "You have not added any skills yet."
            )
        );

        return;
    }

    userSkills.forEach(userSkill => {

        const skill = skills.find(
            item => Number(item.id) === Number(userSkill.skillId)
        );

        const skillName = skill
            ? getSkillName(skill)
            : `Skill ${userSkill.skillId}`;

        const chip = createElement(
            "span",
            "chip",
            `${skillName} · ${proficiencyLabel(userSkill.proficiency)}`
        );

        container.appendChild(chip);

    });
}

// ==========================================
// RENDER DASHBOARD RECOMMENDATIONS
// ==========================================

function renderDashboardRecommendations() {

    const container = getElement(
        "dashboardRecommendations"
    );

    if (!container) return;

    container.replaceChildren();

    if (currentRecommendations.length === 0) {

        container.appendChild(
            createElement(
                "p",
                "muted",
                "No recommendations yet. Add your skills to get started."
            )
        );

        return;
    }

    currentRecommendations.slice(0, 3).forEach(recommendation => {

        const careerId = getCareerId(recommendation);

        const career = allCareers.find(
            item => Number(item.id) === Number(careerId)
        );

        const careerName = career
            ? getCareerName(career)
            : recommendation.careerName || "Career";

        const percentage = getPercentage(
            recommendation.matchPercentage ??
            recommendation.match ??
            recommendation.matchScore
        );

        const item = createElement(
            "div",
            "dashboard-career-item"
        );

        item.style.padding = "12px 0";
        item.style.borderBottom = "1px solid #e6e8f0";

        item.append(
            createElement("strong", "", careerName),
            createElement(
                "p",
                "muted",
                `${percentage}% skill match`
            )
        );

        container.appendChild(item);

    });
}

// ==========================================
// OPEN SKILL GAP PAGE
// ==========================================

async function openSkillGap(careerId, careerName) {

    if (!careerId) {
        alert("Career ID is missing.");
        return;
    }

    currentCareer = {
        id: careerId,
        name: careerName
    };

    selectedResourceSkill = null;

    setText(
        "skillGapCareerTitle",
        careerName
    );

    showPage("skillGapPage");

    await loadSkillGap();
}

// ==========================================
// LOAD SKILL GAP
// ==========================================

async function loadSkillGap() {

    if (!getUserId() || !currentCareer?.id) return;

    const container = getElement(
        "skillGapContainer"
    );

    if (!container) return;

    container.replaceChildren(
        createElement(
            "p",
            "muted",
            "Loading skill-gap analysis..."
        )
    );

    try {

        const data = await apiRequest(
            `/api/skill-gaps/${getUserId()}/${currentCareer.id}/resources`
        );

        const gaps = Array.isArray(data)
            ? data
            : [];

        renderSkillGaps(gaps);

    } catch (error) {

        container.replaceChildren(
            createElement(
                "p",
                "message error",
                error.message
            )
        );

    }
}

// ==========================================
// RENDER SKILL GAP
// ==========================================

function renderSkillGaps(gaps) {

    const container = getElement(
        "skillGapContainer"
    );

    if (!container) return;

    container.replaceChildren();

    if (gaps.length === 0) {

        container.appendChild(
            createElement(
                "p",
                "muted",
                "No skill-gap information is available."
            )
        );

        return;
    }

    gaps.forEach(item => {

        const skillName = item.skillName ||
            item.name ||
            `Skill ${item.skillId ?? ""}`;

        const currentLevel = Number(
            item.currentLevel ?? 0
        );

        const requiredLevel = Number(
            item.requiredLevel ?? 0
        );

        const gap = Math.max(
            0,
            Number(item.gap ?? requiredLevel - currentLevel)
        );

        const complete = gap === 0;

        const card = createElement(
            "div",
            "gap-item"
        );

        const top = createElement(
            "div",
            "gap-top"
        );

        top.append(
            createElement("strong", "", skillName),

            createElement(
                "span",
                complete
                    ? "gap-status complete"
                    : "gap-status",
                complete
                    ? "Requirement met"
                    : "Needs improvement"
            )
        );

        const details = createElement(
            "p",
            "gap-details",
            `Current level: ${proficiencyLabel(currentLevel)} | Required level: ${proficiencyLabel(requiredLevel)}`
        );

        const gapText = createElement(
            "p",
            "gap-details",
            `Skill gap: ${gap}`
        );

        const resourceButton = createElement(
            "button",
            "text-btn",
            "View learning resources"
        );

        resourceButton.type = "button";

        resourceButton.addEventListener("click", () => {

            showResourcesForSkill(
                item,
                skillName
            );

        });

        card.append(
            top,
            details,
            gapText,
            resourceButton
        );

        container.appendChild(card);

    });

    const allResourcesButton = createElement(
        "button",
        "primary-btn",
        "View all learning resources"
    );

    allResourcesButton.style.marginTop = "15px";

    allResourcesButton.addEventListener("click", () => {

        selectedResourceSkill = null;

        loadResources();

    });

    container.appendChild(allResourcesButton);
}

// ==========================================
// OPEN RESOURCES FOR SELECTED SKILL
// ==========================================

function showResourcesForSkill(skill, skillName) {

    selectedResourceSkill = {
        ...skill,
        skillName
    };

    loadResources();
}

// ==========================================
// LOAD LEARNING RESOURCES
// ==========================================

async function loadResources() {

    if (!getUserId() || !currentCareer?.id) return;

    showPage("resourcesPage");

    setText(
        "resourcesCareerTitle",
        selectedResourceSkill
            ? `${currentCareer.name} - ${selectedResourceSkill.skillName}`
            : currentCareer.name
    );

    const container = getElement(
        "resourcesContainer"
    );

    if (!container) return;

    container.replaceChildren(
        createElement(
            "p",
            "muted",
            "Loading resources..."
        )
    );

    try {

        const data = await apiRequest(
            `/api/skill-gaps/${getUserId()}/${currentCareer.id}/resources`
        );

        const gaps = Array.isArray(data)
            ? data
            : [];

        renderResources(gaps);

    } catch (error) {

        container.replaceChildren(
            createElement(
                "p",
                "message error",
                error.message
            )
        );

    }
}

// ==========================================
// RENDER LEARNING RESOURCES
// ==========================================

function renderResources(gaps) {

    const container = getElement(
        "resourcesContainer"
    );

    if (!container) return;

    container.replaceChildren();

    let resourceCount = 0;

    gaps.forEach(item => {

        const skillName = item.skillName ||
            item.name ||
            `Skill ${item.skillId ?? ""}`;

        if (
            selectedResourceSkill &&
            Number(item.skillId) !== Number(selectedResourceSkill.skillId)
        ) {
            return;
        }

        const resources = Array.isArray(item.resources)
            ? item.resources
            : [];

        resources.forEach(resource => {

            resourceCount++;

            const card = createElement(
                "article",
                "resource-card"
            );

            const title = resource.title ||
                resource.name ||
                `Learn ${skillName}`;

            const description = resource.description ||
                `Learning resource for ${skillName}.`;

            card.appendChild(
                createElement("h3", "", title)
            );

            card.appendChild(
                createElement("p", "", description)
            );

            card.appendChild(
                createElement(
                    "p",
                    "muted",
                    `Related skill: ${skillName}`
                )
            );

            const url = resource.url ||
                resource.link;

            if (url) {

                try {

                    const parsedUrl = new URL(url);

                    if (
                        parsedUrl.protocol === "http:" ||
                        parsedUrl.protocol === "https:"
                    ) {

                        const link = createElement(
                            "a",
                            "",
                            "Open learning resource →"
                        );

                        link.href = parsedUrl.href;
                        link.target = "_blank";
                        link.rel = "noopener noreferrer";

                        card.appendChild(link);

                    }

                } catch {
                    // Ignore invalid URLs.
                }

            }

            container.appendChild(card);

        });

    });

    if (resourceCount === 0) {

        container.appendChild(
            createElement(
                "p",
                "muted",
                "No learning resources are available for this selection yet."
            )
        );

    }
}

// ==========================================
// APPLICATION INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Login form
    const loginForm = getElement("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", login);
    }

    // Signup form
    const signupForm = getElement("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", signup);
    }

    // Google login button
    const googleLoginBtn = getElement("googleLoginBtn");

    if (googleLoginBtn) {
        googleLoginBtn.addEventListener(
            "click",
            handleGoogleLogin
        );
    }

    // Google signup button
    const googleSignupBtn = getElement("googleSignupBtn");

    if (googleSignupBtn) {
        googleSignupBtn.addEventListener(
            "click",
            handleGoogleSignup
        );
    }

    // Restore login session
    if (loggedInUser && loggedInUser.id) {

        showPage("dashboardPage");

    } else {

        loggedInUser = null;

        localStorage.removeItem("loggedInUser");

        showPage("loginPage");

    }

});
