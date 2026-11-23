document.addEventListener("DOMContentLoaded", () => {
    initializeCalendar();
    initializeAssistant();
    initializeContactForm();
    initializeNavigation();
});

//-----------Mobile Navigation-------------------------
function initializeNavigation() {
    const header = document.querySelector("header");
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (!header || !menuToggle || !mainNav) return;

    function closeMenu() {
        header.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = header.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after clicking a navigation link
    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when pressing Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Close menu when clicking outside the header
    document.addEventListener("click", event => {
        if (!header.contains(event.target)) {
            closeMenu();
        }
    });
}

//-------------------- SMART FARMING CALENDAR--------------------------
function initializeCalendar() {
    const cropSelect = document.getElementById("calendar-crop");
    const setupForm = document.getElementById("calendar-setup-form");
    const workspace = document.getElementById("calendar-workspace");

    if (!cropSelect || !setupForm || !workspace) {
        return;
    }

    const storageKey = "hydrogrow-calendar-v1";
    const startInput = document.getElementById("calendar-start-date");
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);

    startInput.value = localToday;

    HYDROGROW_CROPS.forEach((crop) => {
        const option = document.createElement("option");
        option.value = crop.id;
        option.textContent = crop.name;
        cropSelect.appendChild(option);
    });

    const stageTemplates = [
        {
            title: "Prepare materials and growing area",
            day: 0,
            description: "Prepare the growing containers or channels, reservoir, growing medium, water, and nutrient solution. Clean the growing area and check that the selected system is ready."
        },
        {
            title: "Seed preparation / seedling setup",
            fraction: 0.08,
            description: "Prepare seeds or place your seedlings in the growing setup. Follow the requirements for your selected crop and growing method."
        },
        {
            title: "Germination or seedling development",
            fraction: 0.2,
            description: "Observe seed or seedling development. Keep the growing environment suitable and check moisture or nutrient solution as appropriate."
        },
        {
            title: "Transplanting (when applicable)",
            fraction: 0.35,
            description: "Move healthy seedlings into their growing positions when they are ready. Handle roots and stems carefully. Skip this activity if your crop was started directly in its final position."
        },
        {
            title: "Check water and nutrient solution",
            fraction: 0.48,
            description: "Check the reservoir water level and nutrient solution. Monitor pH and nutrient concentration using the appropriate testing tools, and adjust according to reliable crop guidance."
        },
        {
            title: "System and plant maintenance",
            fraction: 0.65,
            description: "Inspect the growing system, growing area, and plants. Look for signs of pests, diseases, or nutrient deficiencies. Remove damaged plant parts when appropriate."
        },
        {
            title: "Monitor growth and harvest readiness",
            fraction: 0.85,
            description: "Observe crop development and compare it with the expected growing period. The actual growth rate may vary with the variety and growing conditions."
        },
        {
            title: "Estimated harvest period",
            fraction: 1,
            description: "Check whether the crop has reached the appropriate maturity. Use clean tools, handle produce carefully, and clean and store harvested crops properly."
        }
    ];

    let tasks = [];
    let selectedTaskId = null;
    let currentPlan = null;

    let calendarMonth = new Date();
    let selectedDateKey = null;
    
    function dateAt(baseDate, days) {
        const date = new Date(baseDate);
        date.setDate(date.getDate() + days);
        return date;
    }

    function dateKey(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }

    function formatDate(date) {
        return date.toLocaleDateString(undefined, {
            month: "long",
            day: "numeric",
            year: "numeric"
        });
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, (character) => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };
            return entities[character];
        });
    }

    function getGrowingDuration(crop) {
        const range = String(crop.growingPeriod).match(/(\d+)\s*[–-]\s*(\d+)/);

        if (!range) {
            return 45;
        }

        return Math.round((Number(range[1]) + Number(range[2])) / 2);
    }

    function createSchedule(crop, startDate, method) {
        const duration = getGrowingDuration(crop);

        return stageTemplates.map((stage, index) => {
            let day = stage.day !== undefined
                ? stage.day
                : Math.round(duration * stage.fraction);

            if (method === "seedlings" && index > 0 && index < 3) {
                day = Math.max(1, day - 7);
            }

            return {
                id: `task-${index}`,
                title: stage.title,
                date: dateAt(startDate, day),
                description: stage.description,
                done: false,
                notes: "",
                stage: index + 1
            };
        });
    }

    function savePlan() {
        if (!currentPlan) {
            return;
        }

        const savedPlan = {
            cropId: currentPlan.cropId,
            startDate: currentPlan.startDate,
            system: currentPlan.system,
            method: currentPlan.method,
            plantCount: currentPlan.plantCount,
            tasks: tasks.map((task) => ({
                ...task,
                date: dateKey(task.date)
            }))
        };

        localStorage.setItem(storageKey, JSON.stringify(savedPlan));
    }

    function restorePlan() {
        try {
            const savedPlan = JSON.parse(localStorage.getItem(storageKey));
            if (!savedPlan || !Array.isArray(savedPlan.tasks)) {
                return;
            }

            const crop = HYDROGROW_CROPS.find((item) => item.id === savedPlan.cropId);
            if (!crop) {
                return;
            }

            currentPlan = savedPlan;
            tasks = savedPlan.tasks.map((task) => ({
                ...task,
                date: new Date(`${task.date}T12:00:00`)
            }));

           showPlanSummary(crop, savedPlan);
            workspace.hidden = false;

            if (tasks.length) {
                selectedDateKey = dateKey(tasks[0].date);

                calendarMonth = new Date(
                    tasks[0].date.getFullYear(),
                    tasks[0].date.getMonth(),
                    1
                );
            }

            renderCalendar();

        } catch (error) {
            console.warn("The saved HydroGrow calendar could not be restored.", error);
            localStorage.removeItem(storageKey);
        }
    }

    function showPlanSummary(crop, plan) {
        const summary = document.getElementById("calendar-summary");
        const items = [
            ["SELECTED CROP", crop.name],
            ["START DATE", formatDate(new Date(`${plan.startDate}T12:00:00`))],
            ["HYDROPONIC SYSTEM", plan.system],
            ["NUMBER OF PLANTS", plan.plantCount]
        ];

        summary.innerHTML = items.map(([label, value]) => `
            <div>
                <span>${label}</span>
                <strong>${escapeHTML(value)}</strong>
            </div>
        `).join("");
    }


    function renderCalendar() {
        const calendarGrid = document.getElementById("calendar-month-grid");
        const periodTitle = document.getElementById("calendar-period-title");

        if (!calendarGrid || !tasks.length) {
            return;
        }

        const year = calendarMonth.getFullYear();
        const month = calendarMonth.getMonth();

        periodTitle.textContent = calendarMonth.toLocaleDateString(
            undefined,
            {
                month: "long",
                year: "numeric"
            }
        );

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const todayKey = dateKey(new Date());

        const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        let calendarHTML = weekdays.map(day => `
            <div class="calendar-weekday">${day}</div>
        `).join("");

        // Empty spaces before the first day
        for (let i = 0; i < firstDay; i++) {
            calendarHTML += `
                <div class="calendar-day is-empty"></div>
            `;
        }

        // Generate each day of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const currentKey = dateKey(date);

            const dayTasks = tasks.filter(
                task => dateKey(task.date) === currentKey
            );

            const isToday = currentKey === todayKey;
            const isSelected = currentKey === selectedDateKey;

            const classes = [
                "calendar-day",
                isToday ? "is-today" : "",
                isSelected ? "is-selected" : ""
            ].filter(Boolean).join(" ");

            const taskHTML = dayTasks.map(task => `
                <button
                    type="button"
                    class="calendar-task-chip ${task.done ? "is-complete" : ""}"
                    data-task-id="${task.id}"
                    title="${escapeHTML(task.title)}"
                >
                    ${escapeHTML(task.title)}
                </button>
            `).join("");

            calendarHTML += `
                <div class="${classes}" data-date="${currentKey}">
                    <button
                        type="button"
                        class="calendar-day-number"
                        data-date="${currentKey}"
                        aria-label="Select ${formatDate(date)}"
                    >
                        ${day}
                    </button>

                    <div class="calendar-day-tasks">
                        ${taskHTML}
                    </div>
                </div>
            `;
        }

        calendarGrid.innerHTML = calendarHTML;
    }

    function showTask(task) {
        selectedTaskId = task.id;
        selectedDateKey = dateKey(task.date);

        calendarMonth = new Date(
            task.date.getFullYear(),
            task.date.getMonth(),
            1
        );

        document.getElementById("calendar-detail-title").textContent = task.title;
        document.getElementById("calendar-detail-date").textContent = formatDate(task.date);
        document.getElementById("calendar-detail-description").textContent = task.description;

        const checkbox = document.getElementById("calendar-task-complete");
        const notes = document.getElementById("calendar-task-notes");

        checkbox.disabled = false;
        checkbox.checked = task.done;
        notes.disabled = false;
        notes.value = task.notes;

        renderCalendar();
    }

    setupForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const crop = HYDROGROW_CROPS.find((item) => item.id === cropSelect.value);
        if (!crop || !startInput.value) {
            return;
        }

        const startDate = new Date(`${startInput.value}T12:00:00`);
        const method = document.getElementById("calendar-method").value;
        const system = document.getElementById("calendar-system").value;
        const plantCount = document.getElementById("calendar-plant-count").value;

        tasks = createSchedule(crop, startDate, method);
        currentPlan = {
            cropId: crop.id,
            startDate: startInput.value,
            system,
            method,
            plantCount
        };

        selectedTaskId = null;
        selectedDateKey = dateKey(startDate);

        calendarMonth = new Date(
            startDate.getFullYear(),
            startDate.getMonth(),
            1
        );

        showPlanSummary(crop, currentPlan);
        workspace.hidden = false;

        document.getElementById("calendar-detail-title").textContent = "Select an activity";
        document.getElementById("calendar-detail-date").textContent = "Your growing timeline is ready.";
        document.getElementById("calendar-detail-description").textContent = "Choose an activity from the calendar to view its instructions, mark it complete, or add a note.";
        document.getElementById("calendar-task-complete").disabled = true;
        document.getElementById("calendar-task-notes").disabled = true;

        savePlan();
        renderCalendar();

        workspace.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Select a scheduled task or date
    document.getElementById("calendar-month-grid").addEventListener("click", (event) => {

        const taskButton = event.target.closest("[data-task-id]");

        if (taskButton) {
            const task = tasks.find(
                item => item.id === taskButton.dataset.taskId
            );

            if (task) {
                showTask(task);
            }

            return;
        }

        const dateButton = event.target.closest("[data-date]");

        if (dateButton) {
            selectedDateKey = dateButton.dataset.date;
            renderCalendar();

            const selectedTask = tasks.find(
                task => dateKey(task.date) === selectedDateKey
            );

            if (selectedTask) {
                showTask(selectedTask);
            }
        }
    });

    // Previous month
    document.getElementById("calendar-prev").addEventListener("click", () => {
        calendarMonth.setMonth(calendarMonth.getMonth() - 1);
        renderCalendar();
    });

    // Next month
    document.getElementById("calendar-next").addEventListener("click", () => {
        calendarMonth.setMonth(calendarMonth.getMonth() + 1);
        renderCalendar();
    });

    document.getElementById("calendar-task-complete").addEventListener("change", (event) => {
        const task = tasks.find((item) => item.id === selectedTaskId);
        if (!task) {
            return;
        }

        task.done = event.target.checked;
        savePlan();
        renderCalendar();
    });

    document.getElementById("calendar-task-notes").addEventListener("input", (event) => {
        const task = tasks.find((item) => item.id === selectedTaskId);
        if (!task) {
            return;
        }

        task.notes = event.target.value;
        savePlan();
    });

    restorePlan();
}

//-----------ASK AI ASSISTANT-------------------------
function initializeAssistant() {
    const chatForm = document.getElementById("ai-chat-form");
    const chatInput = document.getElementById("ai-chat-input");
    const chatMessages = document.getElementById("ai-chat-messages");
    const statusText = document.getElementById("ai-status-text");

    if (!chatForm || !chatInput || !chatMessages) {
        return;
    }

    const chatHistory = [];
    const maxHistory = 12;

   
    // Converting Markdown-style formatting to HTML for assistant messages.
    function formatAssistantMessage(message) {
        function escapeHTML(text) {
            return text.replace(/[&<>"']/g, (character) => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[character]);
        }

        function formatInline(text) {
            return escapeHTML(text)
                .replace(/`([^`]+)`/g, "<code>$1</code>")
                .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                .replace(/\*(.*?)\*/g, "<em>$1</em>");
        }

        const lines = String(message).replace(/\r/g, "").split("\n");
        const output = [];
        let paragraph = [];
        let listType = null;

        function closeParagraph() {
            if (paragraph.length) {
                output.push(`<p>${paragraph.map(formatInline).join("<br>")}</p>`);
                paragraph = [];
            }
        }

        function closeList() {
            if (listType) {
                output.push(`</${listType}>`);
                listType = null;
            }
        }

        lines.forEach((line) => {
            const trimmed = line.trim();

            if (!trimmed) {
                closeParagraph();
                closeList();
                return;
            }

            // Headings
            const heading = trimmed.match(/^(#{1,3})\s+(.+)$/);

            if (heading) {
                closeParagraph();
                closeList();

                const level = heading[1].length + 2;
                output.push(
                    `<h${level}>${formatInline(heading[2])}</h${level}>`
                );
                return;
            }

            // Bullet lists
            const bullet = trimmed.match(/^[-*]\s+(.+)$/);

            // Numbered lists
            const numbered = trimmed.match(/^\d+[.)]\s+(.+)$/);

            if (bullet || numbered) {
                closeParagraph();

                const newListType = bullet ? "ul" : "ol";

                if (listType !== newListType) {
                    closeList();
                    output.push(`<${newListType}>`);
                    listType = newListType;
                }

                const content = bullet ? bullet[1] : numbered[1];
                output.push(`<li>${formatInline(content)}</li>`);
                return;
            }

            closeList();
            paragraph.push(trimmed);
        });

        closeParagraph();
        closeList();

        return output.join("");
    }

    function addMessage(message, role, options = {}) {
        const messageElement = document.createElement("div");
        messageElement.className = `ai-message ${role}-message`;

        const label = document.createElement("strong");
        label.textContent = role === "user" ? "You" : "HydroGrow Assistant";

        const content = document.createElement("div");
        content.className = "ai-message-content";

        if (role === "assistant") {
            content.innerHTML = formatAssistantMessage(message);
        } else {
            content.textContent = message;
        }

        messageElement.append(label, content);

        if (options.actionLabel && options.actionHref) {
            const action = document.createElement("a");
            action.className = "ai-message-action";
            action.href = options.actionHref;
            action.textContent = options.actionLabel;
            messageElement.appendChild(action);
        }

        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        return messageElement;
    }


    function setAssistantStatus(message, isOnline = false) {
        if (!statusText) {
            return;
        }

        statusText.textContent = message;
        statusText.classList.toggle("is-online", isOnline);
    }

    function getCropList() {
        return HYDROGROW_CROPS.map((crop) => crop.name).join(", ");
    }

    function findCropInMessage(message) {
        const normalizedMessage = message.toLowerCase();
        return HYDROGROW_CROPS.find((crop) => (
            normalizedMessage.includes(crop.name.toLowerCase())
        ));
    }

    function recommendCrops(message) {
        const beginnerCrops = HYDROGROW_CROPS.filter((crop) => (
            crop.difficulty.toLowerCase() === "easy"
        ));
        const requestedCategory = ["herb", "herbs", "leafy", "vegetable", "fruit"]
            .find((word) => message.toLowerCase().includes(word));
        const matches = requestedCategory
            ? beginnerCrops.filter((crop) => crop.category.toLowerCase().includes(requestedCategory.replace(/s$/, "")))
            : beginnerCrops;
        const recommendations = matches.length ? matches : beginnerCrops;

        return `For a beginner, consider ${recommendations.slice(0, 5).map((crop) => crop.name).join(", ")}. These are marked Easy in the HydroGrow crop profiles. Compare each crop's growing period, light requirements, and nutrient needs before choosing. Available crops in this project: ${getCropList()}.`;
    }

    function recommendSystem(message) {
        const crop = findCropInMessage(message);
        if (crop) {
            return `${crop.name} is listed as suitable for: ${crop.suitableSystems}. Choose a system that matches your available space, budget, water supply, and ability to monitor it. The best choice also depends on the equipment you already have.`;
        }

        return "HydroGrow includes several common options: Kratky and wick systems can suit simpler small setups; Deep Water Culture (DWC) uses an aerated nutrient reservoir; Nutrient Film Technique (NFT) circulates a shallow stream through channels; ebb and flow periodically floods and drains the growing area; and drip systems deliver solution to individual plants. Your crop, space, budget, and maintenance capacity should guide the choice. Tell me which crop you plan to grow for a more specific suggestion.";
    }

    function estimateMaterials(message) {
        const numberMatch = message.match(/\b(\d{1,4})\s*(?:plants?|pcs?|pieces?)\b/i);
        const plantCount = numberMatch ? Math.max(1, Number(numberMatch[1])) : 4;
        const crop = findCropInMessage(message);
        const containers = plantCount;
        const reservoirNote = plantCount <= 4
            ? "one appropriately sized reservoir"
            : "a reservoir sized for the total water and nutrient-solution requirement";

        return `For an initial estimate for ${plantCount} plant${plantCount === 1 ? "" : "s"}, prepare:\n• ${containers} plant positions or net pots\n• ${reservoirNote}\n• A suitable growing medium\n• Hydroponic nutrient solution\n• A pH testing kit and pH adjustment supplies\n• Clean water and a light source appropriate for the crop\n• Tubing and a water pump if your selected system requires circulation\n• An air pump and air stone for systems that need additional root oxygenation\n${crop ? `\nFor ${crop.name}, the listed suitable systems are: ${crop.suitableSystems}.` : "\nThe exact equipment and quantities depend on the hydroponic system and plant spacing."}\nThis is a planning checklist, not a final shopping list. Check the requirements of your selected system before purchasing equipment.`;
    }

    function growingInstructions(message) {
        const crop = findCropInMessage(message);
        if (crop) {
            return `${crop.name} growing notes from the HydroGrow crop profile:\n• Estimated growing period: ${crop.growingPeriod}\n• Light: ${crop.lightRequirements}\n• Water and nutrients: ${crop.waterAndNutrients}\n• Suitable systems: ${crop.suitableSystems}\n• Harvesting: ${crop.harvestingInfo}\nStart with healthy seeds or seedlings, keep the growing area clean, and monitor water and nutrient conditions regularly. Actual results vary with the variety and environment.`;
        }

        return "A general hydroponic growing routine is: (1) prepare and clean the system, (2) start seeds or prepare healthy seedlings, (3) move seedlings when they are ready, (4) maintain the correct water and nutrient solution for the crop, (5) monitor plant growth and inspect for problems, and (6) harvest at the appropriate maturity. Use the crop profile for specific light, pH, EC, and harvest guidance.";
    }

    function answerLocal(message) {
        const text = message.toLowerCase();
        const crop = findCropInMessage(message);

        if (/\b(hello|hi|hey|good morning|good afternoon)\b/.test(text)) {
            return "Hello! I'm the HydroGrow farming guide. You can ask me about crop recommendations, hydroponic systems, equipment, growing instructions, schedules, water, nutrients, or harvesting.";
        }

        if (/\b(calendar|schedule|today|task|timeline|planting date)\b/.test(text)) {
            const savedPlan = localStorage.getItem("hydrogrow-calendar-v1");
            if (savedPlan) {
                const plan = JSON.parse(savedPlan);
                const selectedCrop = HYDROGROW_CROPS.find((item) => item.id === plan.cropId);
                const pendingTasks = plan.tasks.filter((task) => !task.done);
                const nextTask = pendingTasks[0];

                if (selectedCrop && nextTask) {
                    return `Your calendar currently contains a ${selectedCrop.name} plan with ${plan.plantCount} plant(s), using ${plan.system}. Your next pending activity is “${nextTask.title}” on ${new Date(`${nextTask.date}T12:00:00`).toLocaleDateString()}. Open the Smart Farming Calendar to review all activities and update your progress.`;
                }
            }

            return "You can create a personalized growing timeline in the Smart Farming Calendar. Choose a crop, start date, hydroponic system, growing method, and number of plants, then select Generate My Schedule. I can explain the activities in your plan after you create it.";
        }

        if (/\b(recommend|beginner|easy|suitable crop|which crop|what crop)\b/.test(text)) {
            return recommendCrops(message);
        }

        if (/\b(system|dwc|nft|kratky|wick|drip|ebb and flow|hydroponic method)\b/.test(text)) {
            return recommendSystem(message);
        }

        if (/\b(material|equipment|suppl|how much|how many|need to buy|list of)\b/.test(text)) {
            return estimateMaterials(message);
        }

        if (/\b(seed|germinat|transplant|grow|growing|harvest|light|nutrient|water|ph|ec|maintain|care|leaf|temperature)\b/.test(text)) {
            return growingInstructions(message);
        }

        if (crop) {
            return `${crop.name}: ${crop.description}\nEstimated growing period: ${crop.growingPeriod}\nSuitable systems: ${crop.suitableSystems}\nLight requirements: ${crop.lightRequirements}\nWater and nutrients: ${crop.waterAndNutrients}\nHarvesting: ${crop.harvestingInfo}\n\nWould you like recommendations for its system, growing instructions, or a schedule?`;
        }

        return "I can help with HydroGrow's 12 crops, hydroponic systems, materials and equipment, growing instructions, water and nutrient monitoring, harvesting, and your Smart Farming Calendar. Try asking: “Which crops are suitable for beginners?”, “What system is suitable for lettuce?”, or “What materials do I need for 6 plants?”";
    }

    async function getAssistantReply(message) {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message,
                history: chatHistory.slice(0, -1).slice(-maxHistory)
            })
        });

        if (!response.ok) {
            throw new Error("The AI service is not available.");
        }

        const result = await response.json();
        if (!result.reply) {
            throw new Error("The AI service returned an empty response.");
        }

        return result.reply;
    }

    async function handleMessage(message) {
        addMessage(message, "user");
        chatHistory.push({ role: "user", content: message });
        chatInput.value = "";
        chatInput.disabled = true;

        const typingMessage = addMessage("Let me check that for you...", "assistant");
        typingMessage.classList.add("is-typing");

        try {
            const reply = await getAssistantReply(message);
            typingMessage.remove();
            addMessage(reply, "assistant");
            chatHistory.push({ role: "assistant", content: reply });
            setAssistantStatus("AI assistant connected", true);
        } catch (error) {
            console.error("HydroGrow AI connection error:", error);

            typingMessage.remove();
            const localReply = answerLocal(message);
            addMessage(localReply, "assistant");
            chatHistory.push({ role: "assistant", content: localReply });
            setAssistantStatus("Built-in guide mode", false);
        } finally {
            chatInput.disabled = false;
            chatInput.focus();
        }
    }

    chatForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const message = chatInput.value.trim();
        if (message) {
            handleMessage(message);
        }
    });

    document.querySelectorAll(".ai-prompt").forEach((button) => {
        button.addEventListener("click", () => {
            chatInput.value = button.textContent.trim();
            chatInput.focus();
        });
    });

    setAssistantStatus("Built-in guide mode", false);
}


//-----------CONTACT FORM FRONT-END VALIDATION-------------------------
function initializeContactForm() {
    const contactForm = document.getElementById("contact-form");
    const statusMessage = document.getElementById("contact-form-note");

    if (!contactForm || !statusMessage) {
        return;
    }

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const formData = new FormData(contactForm);

        const contactData = {
            name: formData.get("name"),
            email: formData.get("email"),
            subject: formData.get("subject"),
            message: formData.get("message")
        };

        statusMessage.textContent = "Sending your inquiry...";
        statusMessage.className = "contact-form-note";

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contactData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Unable to send your inquiry."
                );
            }

            statusMessage.textContent = result.message;
            statusMessage.classList.add("is-success");

            contactForm.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            statusMessage.textContent = error.message;
            statusMessage.classList.add("is-error");

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        }
    });
}
