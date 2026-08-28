let selectedStartDate = null;
let selectedEndDate = null;
function updateDateLabel() {
const now = new Date();
const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
selectedStartDate = firstDay;
selectedEndDate = lastDay;
const monthName = now.toLocaleString("en-US", { month: "long" });
const year = now.getFullYear();
const dateLabel = document.getElementById("dateLabel");
if (dateLabel) {
dateLabel.textContent = `${monthName} ${year} overview`;
}
updateDateButton(firstDay, lastDay);
}
function updateDateButton(start, end) {
const dateButton = document.querySelector(".date-button");
if (!dateButton) {
return;
}
const formatDate = date => {
return date.toLocaleDateString("en-US", {
day: "2-digit",
month: "short",
year: "numeric"
});
};
dateButton.innerHTML = `${formatDate(start)} – ${formatDate(end)}<span>▣</span>`;
}
function setupDatePicker() {
const dateButton = document.querySelector(".date-button");
if (!dateButton) {
return;
}
const popup = document.createElement("div");
popup.className = "date-popup";
popup.innerHTML = `         <div class="date-popup-title">
            Select Date Range         </div>         <div class="date-input-group">             <label>From</label>             <input type="date" id="startDate">         </div>         <div class="date-input-group">             <label>To</label>             <input type="date" id="endDate">         </div>         <div class="date-popup-actions">             <button type="button" id="cancelDate">
                Cancel             </button>             <button type="button" id="applyDate">
                Apply             </button>         </div>
    `;
dateButton.parentElement.style.position = "relative";
dateButton.parentElement.appendChild(popup);
const startDate = popup.querySelector("#startDate");
const endDate = popup.querySelector("#endDate");
const applyDate = popup.querySelector("#applyDate");
const cancelDate = popup.querySelector("#cancelDate");
function dateToInput(date) {
const year = date.getFullYear();
const month = String(date.getMonth() + 1).padStart(2, "0");
const day = String(date.getDate()).padStart(2, "0");
return `${year}-${month}-${day}`;
}
startDate.value = dateToInput(selectedStartDate);
endDate.value = dateToInput(selectedEndDate);
dateButton.addEventListener("click", e => {
e.stopPropagation();
startDate.value = dateToInput(selectedStartDate);
endDate.value = dateToInput(selectedEndDate);
popup.classList.toggle("show");
});
applyDate.addEventListener("click", () => {
if (!startDate.value || !endDate.value) {
return;
}
if (startDate.value > endDate.value) {
alert("End date cannot be before start date.");
return;
}
selectedStartDate = new Date(startDate.value + "T00:00:00");
selectedEndDate = new Date(endDate.value + "T23:59:59");
updateDateButton(selectedStartDate, selectedEndDate);
popup.classList.remove("show");
refreshDashboard();
});
cancelDate.addEventListener("click", () => {
popup.classList.remove("show");
});
document.addEventListener("click", e => {
if (!dateButton.contains(e.target) && !popup.contains(e.target)) {
popup.classList.remove("show");
}
});
}
const categories = [
{
name: "Food & Dining",
color: "#ff5555",
icon: "🍔"
},
{
name: "Transport",
color: "#4d9cff",
icon: "🚕"
},
{
name: "Shopping",
color: "#ffbd26",
icon: "🛍️"
},
{
name: "Bills & Utilities",
color: "#31d17c",
icon: "💡"
},
{
name: "Entertainment",
color: "#9b67ff",
icon: "🎮"
},
{
name: "Health",
color: "#32c9d6",
icon: "💊"
},
{
name: "Others",
color: "#8d99aa",
icon: "◉"
}
];
const defaultTransactions = [
{
id: 1,
description: "Monthly Salary",
category: "Salary",
type: "income",
amount: 58000,
date: "2026-08-01",
payment: "Bank Transfer"
},
{
id: 2,
description: "Freelance Project",
category: "Salary",
type: "income",
amount: 12000,
date: "2026-08-10",
payment: "Bank Transfer"
},
{
id: 3,
description: "Swiggy Order",
category: "Food & Dining",
type: "expense",
amount: 450,
date: "2026-08-23",
payment: "UPI"
},
{
id: 4,
description: "Uber Ride",
category: "Transport",
type: "expense",
amount: 320,
date: "2026-08-22",
payment: "UPI"
},
{
id: 5,
description: "Amazon Shopping",
category: "Shopping",
type: "expense",
amount: 2400,
date: "2026-08-20",
payment: "Card"
},
{
id: 6,
description: "Electricity Bill",
category: "Bills & Utilities",
type: "expense",
amount: 1850,
date: "2026-08-18",
payment: "UPI"
},
{
id: 7,
description: "Movie Tickets",
category: "Entertainment",
type: "expense",
amount: 600,
date: "2026-08-16",
payment: "Card"
},
{
id: 8,
description: "Restaurant Dinner",
category: "Food & Dining",
type: "expense",
amount: 1250,
date: "2026-08-14",
payment: "UPI"
},
{
id: 9,
description: "Pharmacy",
category: "Health",
type: "expense",
amount: 750,
date: "2026-08-12",
payment: "Cash"
},
{
id: 10,
description: "Metro Recharge",
category: "Transport",
type: "expense",
amount: 500,
date: "2026-08-09",
payment: "UPI"
}
];
const defaultBudgets = [
{
id: 1,
category: "Food & Dining",
limit: 6000
},
{
id: 2,
category: "Transport",
limit: 3000
},
{
id: 3,
category: "Shopping",
limit: 5000
},
{
id: 4,
category: "Bills & Utilities",
limit: 4000
},
{
id: 5,
category: "Entertainment",
limit: 2500
},
{
id: 6,
category: "Health",
limit: 3000
}
];
let transactions = [];
let budgets = [];
try {
const savedTransactions = localStorage.getItem("spendwiseTransactions");
transactions = savedTransactions ? JSON.parse(savedTransactions) : defaultTransactions;
if (!Array.isArray(transactions)) {
transactions = defaultTransactions;
}
} catch (error) {
console.error("Failed to load transactions:", error);
transactions = defaultTransactions;
}
try {
const savedBudgets = localStorage.getItem("spendwiseBudgets");
budgets = savedBudgets ? JSON.parse(savedBudgets) : defaultBudgets;
if (!Array.isArray(budgets)) {
budgets = defaultBudgets;
}
} catch (error) {
console.error("Failed to load budgets:", error);
budgets = defaultBudgets;
}
function saveData() {
try {
localStorage.setItem("spendwiseTransactions", JSON.stringify(transactions));
localStorage.setItem("spendwiseBudgets", JSON.stringify(budgets));
} catch (error) {
console.error("Failed to save data:", error);
showToast("Unable to save data");
}
}
const balanceValue = document.getElementById("balanceValue");
const incomeValue = document.getElementById("incomeValue");
const expenseValue = document.getElementById("expenseValue");
const savingValue = document.getElementById("savingValue");
const recentTransactions = document.getElementById("recentTransactions");
const transactionTable = document.getElementById("transactionTable");
const categoryList = document.getElementById("categoryList");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const globalSearch = document.getElementById("globalSearch");
const budgetOverview = document.getElementById("budgetOverview");
const budgetGrid = document.getElementById("budgetGrid");
const modalBackdrop = document.getElementById("modalBackdrop");
const transactionForm = document.getElementById("transactionForm");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const paymentInput = document.getElementById("payment");
const descriptionInput = document.getElementById("description");
const toast = document.getElementById("toast");
function formatCurrency(amount) {
const currency = localStorage.getItem("spendwiseCurrency") || "INR";
const locale = currency === "USD" ? "en-US" : "en-IN";
return new Intl.NumberFormat(locale, {
style: "currency",
currency: currency,
maximumFractionDigits: 2
}).format(amount);
}
function formatDate(date) {
if (!date) {
return "—";
}
const parts = String(date).split("-");
if (parts.length === 3) {
const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
return d.toLocaleDateString("en-IN", {
day: "2-digit",
month: "short",
year: "numeric"
});
}
const d = new Date(date);
if (isNaN(d.getTime())) {
return "Invalid date";
}
return d.toLocaleDateString("en-IN", {
day: "2-digit",
month: "short",
year: "numeric"
});
}
function getCategory(categoryName) {
return categories.find(category => category.name === categoryName);
}
function calculateTotals() {
const filteredTransactions = transactions.filter(transaction => {
if (!selectedStartDate || !selectedEndDate) {
return true;
}
const transactionDate = new Date(transaction.date + "T00:00:00");
return transactionDate >= selectedStartDate && transactionDate <= selectedEndDate;
});
const income = filteredTransactions.filter(transaction => transaction.type === "income").reduce((total, transaction) => total + Number(transaction.amount), 0);
const expenses = filteredTransactions.filter(transaction => transaction.type === "expense").reduce((total, transaction) => total + Number(transaction.amount), 0);
const balance = income - expenses;
const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
return {
income,
expenses,
balance,
savingsRate
};
}
function calculatePreviousMonthTotals() {
const start = new Date(selectedStartDate);
const end = new Date(selectedEndDate);
const previousStart = new Date(start.getFullYear(), start.getMonth() - 1, start.getDate());
const previousEnd = new Date(end.getFullYear(), end.getMonth() - 1, end.getDate(), 23, 59, 59);
const previousTransactions = transactions.filter(transaction => {
const date = new Date(transaction.date + "T00:00:00");
return date >= previousStart && date <= previousEnd;
});
const income = previousTransactions.filter(t => t.type === "income").reduce((total, t) => total + Number(t.amount), 0);
const expenses = previousTransactions.filter(t => t.type === "expense").reduce((total, t) => total + Number(t.amount), 0);
return {
income,
expenses,
balance: income - expenses
};
}
function updateStats() {
const totals = calculateTotals();
const previous = calculatePreviousMonthTotals();
incomeValue.textContent = formatCurrency(totals.income);
expenseValue.textContent = formatCurrency(totals.expenses);
balanceValue.textContent = formatCurrency(totals.balance);
savingValue.textContent = `${totals.savingsRate.toFixed(1)}%`;
function change(current, previous) {
if (previous === 0) {
return 0;
}
return ((current - previous) / previous) * 100;
}
document.getElementById("balanceChange").textContent = `${change(totals.balance, previous.balance).toFixed(1)}% from last month`;
document.getElementById("incomeChange").textContent = `${change(totals.income, previous.income).toFixed(1)}% from last month`;
document.getElementById("expenseChange").textContent = `${change(totals.expenses, previous.expenses).toFixed(1)}% from last month`;
document.getElementById("savingChange").textContent = `from last month`;
}
function populateCategories() {
categoryInput.innerHTML = "";
categories.forEach(category => {
const option = document.createElement("option");
option.value = category.name;
option.textContent = `${category.icon} ${category.name}`;
categoryInput.appendChild(option);
});
categoryFilter.innerHTML = `<option value="all">All Categories</option>`;
categories.forEach(category => {
const option = document.createElement("option");
option.value = category.name;
option.textContent = category.name;
categoryFilter.appendChild(option);
});
}
function getTransactionIcon(transaction) {
if (transaction.category === "Salary") {
return "💰";
}
const category = getCategory(transaction.category);
return category ? category.icon : "◉";
}
function renderRecentTransactions() {
    if (!recentTransactions) {
        return;
    }
    recentTransactions.innerHTML = "";
    const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    if (recent.length === 0) {
        recentTransactions.innerHTML = `
            <div class="empty-transactions">
                No recent transactions
            </div>
        `;
        return;
    }
    recent.forEach(transaction => {
        const item = document.createElement("div");
        item.className = "transaction-item";
        const sign = transaction.type === "income" ? "+" : "-";
        item.innerHTML = `
            <div class="tx-icon">
                ${getTransactionIcon(transaction)}
            </div>
            <div>
                <div class="tx-name">
                    ${escapeHTML(transaction.description)}
                </div>
                <div class="tx-sub">
                    ${escapeHTML(transaction.category)}
                    •
                    ${formatDate(transaction.date)}
                </div>
            </div>
            <div class="tx-type ${transaction.type === "income" ? "income-text" : "expense-text"}">
                ${transaction.type}
            </div>
            <div class="tx-amount ${transaction.type === "income" ? "income-text" : "expense-text"}">
                ${sign}${formatCurrency(transaction.amount)}
            </div>
        `;
        recentTransactions.appendChild(item);
    });
}
function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function getFilteredTransactions() {
    let result = [...transactions];
    const activeFilter = document.querySelector(".filter.active");
    const filterType = activeFilter ? activeFilter.dataset.filter : "all";
    if (filterType !== "all") {
        result = result.filter(transaction => transaction.type === filterType);
    }
    const selectedCategory = categoryFilter.value;
    if (selectedCategory !== "all") {
        result = result.filter(transaction => transaction.category === selectedCategory);
    }
    const search = globalSearch.value.trim().toLowerCase();
    if (search) {
        result = result.filter(transaction =>
            transaction.description.toLowerCase().includes(search) ||
            transaction.category.toLowerCase().includes(search) ||
            transaction.payment.toLowerCase().includes(search) ||
            transaction.type.toLowerCase().includes(search)
        );
    }
    if (sortFilter.value === "latest") {
        result.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    if (sortFilter.value === "high") {
        result.sort((a, b) => b.amount - a.amount);
    }
    if (sortFilter.value === "low") {
        result.sort((a, b) => a.amount - b.amount);
    }
    return result;
}
function renderTransactionTable() {
    transactionTable.innerHTML = "";
    const filtered = getFilteredTransactions();
    if (filtered.length === 0) {
        transactionTable.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;padding:30px;color:#91a0b8;">
                    No transactions found.
                </td>
            </tr>
        `;
        return;
    }
    filtered.forEach(transaction => {
        const row = document.createElement("tr");
        const sign = transaction.type === "income" ? "+" : "-";
        row.innerHTML = `
            <td>
                <div class="table-description">
                    <div class="tx-icon">
                        ${getTransactionIcon(transaction)}
                    </div>
                    <div>
                        <strong>
                            ${escapeHTML(transaction.description)}
                        </strong>
                        <small>
                            ${escapeHTML(transaction.payment)}
                        </small>
                    </div>
                </div>
            </td>
            <td>${escapeHTML(transaction.category)}</td>
            <td>
                <span class="pill ${transaction.type}">
                    ${transaction.type}
                </span>
            </td>
            <td class="${transaction.type === "income" ? "income-text" : "expense-text"}">
                ${sign}${formatCurrency(transaction.amount)}
            </td>
            <td>${formatDate(transaction.date)}</td>
            <td>
                <button class="action-btn" onclick="editTransaction(${transaction.id})" title="Edit">✏️</button>
                <button class="action-btn" onclick="deleteTransaction(${transaction.id})" title="Delete">🗑️</button>
            </td>
        `;
        transactionTable.appendChild(row);
    });
}
function deleteTransaction(id) {
    const confirmed = confirm("Delete this transaction?");
    if (!confirmed) {
        return;
    }
    transactions = transactions.filter(transaction => transaction.id !== id);
    saveData();
    refreshDashboard();
    showToast("Transaction deleted successfully");
}
function calculateCategoryExpenses() {
    const result = {};
    categories.forEach(category => {
        result[category.name] = 0;
    });
    transactions.filter(transaction => transaction.type === "expense").forEach(transaction => {
        if (result[transaction.category] !== undefined) {
            result[transaction.category] += Number(transaction.amount);
        }
    });
    return result;
}
function renderCategoryList() {
    categoryList.innerHTML = "";
    const data = calculateCategoryExpenses();
    const total = Object.values(data).reduce((sum, value) => sum + value, 0);
    const sorted = Object.entries(data)
        .filter(([, amount]) => amount > 0)
        .sort((a, b) => b[1] - a[1]);
    sorted.forEach(([categoryName, amount]) => {
        const category = getCategory(categoryName);
        const percentage = total > 0 ? (amount / total) * 100 : 0;
        const row = document.createElement("div");
        row.className = "category-row";
        row.innerHTML = `
            <i style="background:${category.color}"></i>
            <span>${categoryName}</span>
            <span>${percentage.toFixed(0)}%</span>
        `;
        categoryList.appendChild(row);
    });
    document.getElementById("donutTotal").textContent = formatCurrency(total);
}
function renderBudgetOverview() {
    budgetOverview.innerHTML = "";
    budgets.slice(0, 5).forEach(budget => {
        const spent = transactions
            .filter(transaction => transaction.type === "expense" && transaction.category === budget.category)
            .reduce((sum, transaction) => sum + Number(transaction.amount), 0);
        const percentage = Math.min((spent / budget.limit) * 100, 100);
        const row = document.createElement("div");
        row.className = "budget-row";
        row.innerHTML = `
            <div class="budget-line">
                <span>${budget.category}</span>
                <span>${formatCurrency(spent)} / ${formatCurrency(budget.limit)}</span>
            </div>
            <div class="progress">
                <i style="width:${percentage}%"></i>
            </div>
        `;
        budgetOverview.appendChild(row);
    });
}
function renderBudgetPage() {
    budgetGrid.innerHTML = "";
    budgets.forEach(budget => {
        const spent = transactions
            .filter(transaction => transaction.type === "expense" && transaction.category === budget.category)
            .reduce((sum, transaction) => sum + Number(transaction.amount), 0);
        const actualPercentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
        const percentage = Math.min(actualPercentage, 100);
        const category = getCategory(budget.category);
        const card = document.createElement("div");
        card.className = "budget-card";
        card.innerHTML = `
            <div class="budget-card-header">
                <div class="budget-card-icon">
                    ${category?.icon || "◉"}
                </div>
                <div class="budget-card-title">
                    <strong>${escapeHTML(budget.category)}</strong>
                    <small>Monthly budget</small>
                </div>
                <div class="budget-actions">
                    <span class="budget-status">
                        ${
                            actualPercentage >= 100
                                ? "Over Budget"
                                : actualPercentage >= 80
                                    ? "Almost Full"
                                    : actualPercentage >= 50
                                        ? "Half Used"
                                        : "On Track"
                        }
                    </span>
                </div>
            </div>
            <div class="budget-card-actions">
                <button class="action-btn" onclick="editBudget(${budget.id})" title="Edit Budget">✏️</button>
                <button class="action-btn" onclick="deleteBudget(${budget.id})" title="Delete Budget">🗑️</button>
            </div>
            <div class="budget-amount">
                <div>
                    ${formatCurrency(spent)} / ${formatCurrency(budget.limit)}
                </div>
                <span class="budget-percentage">
                    ${actualPercentage.toFixed(0)}%
                </span>
            </div>
            <div class="progress">
                <i class="${
                    actualPercentage >= 100
                        ? "budget-danger"
                        : actualPercentage >= 80
                            ? "budget-warning"
                            : "budget-safe"
                }" style="width:${percentage}%"></i>
            </div>
            <div class="budget-remaining">
                ${
                    spent >= budget.limit
                        ? `${formatCurrency(spent - budget.limit)} over budget`
                        : `${formatCurrency(budget.limit - spent)} remaining`
                }
            </div>
        `;
        budgetGrid.appendChild(card);
    });
}
function editBudget(id) {
    const budget = budgets.find(item => item.id === id);
    if (!budget) {
        return;
    }
    const newAmount = Number(prompt(`Enter new monthly budget for ${budget.category}:`, budget.limit));
    if (!newAmount || newAmount <= 0) {
        showToast("Please enter a valid budget amount");
        return;
    }
    budget.limit = newAmount;
    saveData();
    renderBudgetPage();
    renderBudgetOverview();
    showToast("Budget updated successfully");
}
function deleteBudget(id) {
    const budget = budgets.find(item => item.id === id);
    if (!budget) {
        return;
    }
    const confirmed = confirm(`Delete the ${budget.category} budget?`);
    if (!confirmed) {
        return;
    }
    budgets = budgets.filter(item => item.id !== id);
    saveData();
    renderBudgetPage();
    renderBudgetOverview();
    showToast("Budget deleted successfully");
}
function openModal() {
    editingTransactionId = null;
    modalBackdrop.classList.add("show");
    transactionForm.reset();
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    dateInput.value = today;
    document.querySelectorAll(".type-tab").forEach(tab => tab.classList.remove("active"));
    const expenseTab = document.querySelector('.type-tab[data-type="expense"]');
    if (expenseTab) {
        expenseTab.classList.add("active");
    }
    modalBackdrop.dataset.type = "expense";
}
function closeModal() {
    modalBackdrop.classList.remove("show");
    editingTransactionId = null;
}
function addTransaction(event) {
    event.preventDefault();
    const type = modalBackdrop.dataset.type || "expense";
    const amount = Number(amountInput.value);
    const description = descriptionInput.value.trim();
    if (!amount || amount <= 0 || !description || !dateInput.value || !categoryInput.value || !paymentInput.value) {
        showToast("Please enter valid transaction details");
        return;
    }
    if (editingTransactionId !== null) {
        const transaction = transactions.find(item => item.id === editingTransactionId);
        if (transaction) {
            transaction.description = description;
            transaction.category = categoryInput.value;
            transaction.type = type;
            transaction.amount = amount;
            transaction.date = dateInput.value;
            transaction.payment = paymentInput.value;
        }
        saveData();
        editingTransactionId = null;
        closeModal();
        refreshDashboard();
        showToast("Transaction updated successfully");
        return;
    }
    const duplicate = transactions.some(transaction =>
        transaction.description.toLowerCase() === description.toLowerCase() &&
        transaction.category === categoryInput.value &&
        transaction.type === type &&
        Number(transaction.amount) === amount &&
        transaction.date === dateInput.value &&
        transaction.payment === paymentInput.value
    );
    if (duplicate) {
        const confirmed = confirm("A transaction with the same details already exists.\n\nDo you still want to add it?");
        if (!confirmed) {
            return;
        }
    }
    const transaction = {
        id: Date.now(),
        description: description,
        category: categoryInput.value,
        type: type,
        amount: amount,
        date: dateInput.value,
        payment: paymentInput.value
    };
    transactions.unshift(transaction);
    saveData();
    closeModal();
    refreshDashboard();
    showToast("Transaction added successfully");
}
function setupTypeTabs() {
    document.querySelectorAll(".type-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".type-tab").forEach(item => item.classList.remove("active"));
            tab.classList.add("active");
            modalBackdrop.dataset.type = tab.dataset.type;
        });
    });
}
let toastTimer;
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
function setupNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const page = item.dataset.page;
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");
            showPage(page);
            document.getElementById("sidebar").classList.remove("active");
        });
    });
    document.querySelectorAll("[data-page]").forEach(button => {
        if (button.classList.contains("nav-item")) {
            return;
        }
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });
}
function showPage(page) {
    document.querySelectorAll(".page").forEach(section => section.classList.remove("active-page"));
    const target = document.getElementById(`${page}Page`);
    if (target) {
        target.classList.add("active-page");
    }
    const sectionTitle = document.getElementById("sectionTitle");
    const titles = {
        dashboard: "Dashboard",
        transactions: "Transactions",
        budgets: "Budgets",
        analytics: "Analytics",
        goals: "Financial Goals",
        reports: "Reports",
        settings: "Settings"
    };
    sectionTitle.textContent = titles[page] || "Dashboard";
    if (page === "transactions") {
        renderTransactionTable();
    }
    if (page === "budgets") {
        renderBudgetPage();
    }
    if (page === "analytics") {
        updateAnalyticsStats();
        setTimeout(renderCharts, 50);
    }
    if (page === "goals") {
        renderGoals();
    }
    if (page === "reports") {
        generateReport();
    }
}
function setupTheme() {
    const themeToggle = document.getElementById("themeToggle");
    if (!themeToggle) {
        return;
    }
    const icon = themeToggle.querySelector(".theme-icon");
    const label = themeToggle.querySelector(".theme-label");
    function updateThemeButton() {
        const isLight = document.body.classList.contains("light");
        if (isLight) {
            icon.textContent = "☀";
            label.textContent = "Light Mode";
        } else {
            icon.textContent = "☾";
            label.textContent = "Dark Mode";
        }
    }
    const savedTheme = localStorage.getItem("spendwiseTheme");
    const rememberTheme = localStorage.getItem("spendwiseRememberTheme");
    if (savedTheme === "light" && rememberTheme !== "false") {
        document.body.classList.add("light");
    } else {
        document.body.classList.remove("light");
    }
    updateThemeButton();
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light");
        const theme = document.body.classList.contains("light") ? "light" : "dark";
        const rememberToggle = document.getElementById("rememberThemeToggle");
        if (rememberToggle && rememberToggle.checked) {
            localStorage.setItem("spendwiseTheme", theme);
        } else {
            localStorage.removeItem("spendwiseTheme");
        }
        updateThemeButton();
        renderCharts();
    });
}
function setupMobileMenu() {
    const mobileMenu = document.getElementById("mobileMenu");
    const sidebar = document.getElementById("sidebar");
    if (!mobileMenu || !sidebar) return;
    mobileMenu.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });
}
function setupFilters() {
    document.querySelectorAll(".filter").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".filter").forEach(item => {
                item.classList.remove("active");
            });
            button.classList.add("active");
            renderTransactionTable();
        });
    });
    categoryFilter.addEventListener("change", renderTransactionTable);
    sortFilter.addEventListener("change", renderTransactionTable);
    globalSearch.addEventListener("input", renderTransactionTable);
    document.getElementById("notificationBtn").addEventListener("click", () => {
        const notificationsEnabled = localStorage.getItem("spendwiseNotifications");
        if (notificationsEnabled === "false") {
            showToast("Notifications are disabled");
            return;
        }
        const messages = [];
        budgets.forEach(budget => {
            const spent = transactions.filter(transaction => transaction.type === "expense" && transaction.category === budget.category).reduce((sum, transaction) => sum + Number(transaction.amount), 0);
            const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
            if (percentage >= 100) {
                messages.push(`⚠️ ${budget.category} is over budget`);
            } else if (percentage >= 80) {
                messages.push(`⚠️ ${budget.category} is ${percentage.toFixed(0)}% used`);
            }
        });
        goals.forEach(goal => {
            const progress = goal.target > 0 ? (Number(goal.saved) / Number(goal.target)) * 100 : 0;
            if (progress >= 100) {
                messages.push(`🎉 Goal completed: ${goal.name}`);
            }
        });
        if (messages.length === 0) {
            showToast("🔔 You're all caught up!");
            return;
        }
        showToast(messages.join(" • "));
    });
}
function setupModal() {
    document.getElementById("openAddBtn").addEventListener("click", openModal);
    document.getElementById("closeModal").addEventListener("click", closeModal);
    document.getElementById("cancelModal").addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", event => {
        if (event.target === modalBackdrop) closeModal();
    });
    transactionForm.addEventListener("submit", addTransaction);
}
function setupBudgetButton() {
    document.getElementById("addBudgetBtn").addEventListener("click", () => {
        const category = prompt("Enter budget category:\n\n" + categories.map(category => category.name).join("\n"));
        if (!category) return;
        const validCategory = categories.some(item => item.name.toLowerCase() === category.toLowerCase());
        if (!validCategory) {
            showToast("Invalid category. Please enter a category from the list.");
            return;
        }
        const amount = Number(prompt("Enter monthly budget amount:"));
        if (!amount || amount <= 0) {
            showToast("Please enter a valid budget amount");
            return;
        }
        const existingBudget = budgets.find(budget => budget.category.toLowerCase() === category.toLowerCase());
        let budgetMessage = "Budget added successfully";
        if (existingBudget) {
            const update = confirm(`A budget already exists for ${existingBudget.category}.\n\nCurrent budget: ${formatCurrency(existingBudget.limit)}\nNew budget: ${formatCurrency(amount)}\n\nDo you want to update it?`);
            if (!update) return;
            existingBudget.limit = amount;
            budgetMessage = "Budget updated successfully";
        } else {
            budgets.push({
                id: Date.now(),
                category: categories.find(item => item.name.toLowerCase() === category.toLowerCase()).name,
                limit: amount
            });
        }
        saveData();
        renderBudgetPage();
        renderBudgetOverview();
        showToast(budgetMessage);
    });
}
function exportCSV() {
    if (transactions.length === 0) {
        showToast("No transactions to export");
        return;
    }
    const headers = ["Description", "Category", "Type", "Amount", "Date", "Payment Method"];
    const rows = transactions.map(transaction => [
        transaction.description,
        transaction.category,
        transaction.type,
        transaction.amount,
        transaction.date,
        transaction.payment
    ]);
    const csv = [headers, ...rows].map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "spendwise-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("CSV exported successfully");
}
function importCSV(event) {
    const file = event.target.files[0];
    if (!file) {
        return;
    }
    const reader = new FileReader();
    reader.onload = function () {
        const lines = reader.result
            .split(/\r?\n/)
            .filter(line => line.trim() !== "")
            .slice(1);
        const imported = [];
        lines.forEach(line => {
            const parts = line.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);
            if (!parts || parts.length < 6) {
                return;
            }
            const values = parts.map(value =>
                value.trim().replace(/^"|"$/g, "").replace(/""/g, '"')
            );
            const amount = Number(values[3]);
            const type = values[2].toLowerCase();
            const category = values[1];
            const date = values[4];
            const validDate =
                /^\d{4}-\d{2}-\d{2}$/.test(date) &&
                !isNaN(new Date(date).getTime());
            const validExpenseCategory = categories.some(
                categoryItem =>
                    categoryItem.name.toLowerCase() === category.toLowerCase()
            );
            if (
                !values[0] ||
                !category ||
                !["income", "expense"].includes(type) ||
                (type === "expense" && !validExpenseCategory) ||
                isNaN(amount) ||
                amount <= 0 ||
                !validDate ||
                !values[5]
            ) {
                return;
            }
            imported.push({
                id: Date.now() + Math.random(),
                description: values[0],
                category:
                    type === "expense"
                        ? (
                            categories.find(
                                categoryItem =>
                                    categoryItem.name.toLowerCase() ===
                                    category.toLowerCase()
                            )?.name || category
                        )
                        : category,
                type: type,
                amount: amount,
                date: date,
                payment: values[5]
            });
        });
        if (imported.length === 0) {
            showToast("No valid transactions found in CSV");
            return;
        }
        transactions = [...imported, ...transactions];
        saveData();
        refreshDashboard();
        showToast(`${imported.length} transactions imported successfully`);
    };
    reader.readAsText(file);
    event.target.value = "";
}

let barChart;
let donutChart;
let lineChart;
let dailyChart;

function chartTextColor() {
    return document.body.classList.contains("light")
        ? "#657089"
        : "#91a0b8";
}

function monthlyData() {
    const now = new Date();
    const months = [];
    const income = [];
    const expenses = [];
    for (let i = 5; i >= 0; i--) {
        const date = new Date(
            now.getFullYear(),
            now.getMonth() - i,
            1
        );
        const year = date.getFullYear();
        const month = date.getMonth();
        months.push(
            date.toLocaleDateString("en-IN", {
                month: "short"
            })
        );
        let monthlyIncome = 0;
        let monthlyExpenses = 0;
        transactions.forEach(transaction => {
            const transactionDate = new Date(transaction.date);
            if (
                transactionDate.getFullYear() === year &&
                transactionDate.getMonth() === month
            ) {
                if (transaction.type === "income") {
                    monthlyIncome += Number(transaction.amount);
                } else {
                    monthlyExpenses += Number(transaction.amount);
                }
            }
        });
        income.push(monthlyIncome);
        expenses.push(monthlyExpenses);
    }
    return {
        months,
        income,
        expenses
    };
}

function renderCharts() {
    if (typeof Chart === "undefined") {
        return;
    }
    const textColor = chartTextColor();
    const gridColor = document.body.classList.contains("light")
        ? "#e5e9f0"
        : "#1d2a3e";
    Chart.defaults.color = textColor;
    Chart.defaults.font.family = "Inter, Arial, sans-serif";

    const barCanvas = document.getElementById("barChart");
    if (barCanvas) {
        if (barChart) {
            barChart.destroy();
        }
        const data = monthlyData();
        barChart = new Chart(barCanvas, {
            type: "bar",
            data: {
                labels: data.months,
                datasets: [
                    {
                        label: "Income",
                        data: data.income,
                        backgroundColor: "#31d17c",
                        borderRadius: 2,
                        borderSkipped: false,
                        barPercentage: 0.78,
                        categoryPercentage: 0.78
                    },
                    {
                        label: "Expenses",
                        data: data.expenses,
                        backgroundColor: "#ff5555",
                        borderRadius: 2,
                        borderSkipped: false,
                        barPercentage: 0.78,
                        categoryPercentage: 0.78
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 600,
                    easing: "easeOutQuart"
                },
                interaction: {
                    mode: "index",
                    intersect: false
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: "rgba(10, 18, 32, 0.96)",
                        titleColor: "#ffffff",
                        bodyColor: "#d8e0ed",
                        padding: 6,
                        cornerRadius: 5,
                        displayColors: true,
                        boxWidth: 7,
                        boxHeight: 7,
                        boxPadding: 2,
                        titleMarginBottom: 3,
                        titleFont: {
                            size: 9
                        },
                        bodyFont: {
                            size: 9
                        },
                        callbacks: {
                            label: context =>
                                `${context.dataset.label}: ${formatCurrency(context.raw)}`
                        }
                    }
                },
                scales: {
                    x: {
                        border: {
                            display: false
                        },
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: textColor,
                            padding: 6,
                            font: {
                                size: 9,
                                family: "Inter"
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        border: {
                            display: false
                        },
                        grid: {
                            color: gridColor,
                            drawTicks: false
                        },
                        ticks: {
                            color: textColor,
                            padding: 6,
                            font: {
                                size: 9,
                                family: "Inter"
                            },
                            callback: value =>
                                formatCurrency(value / 1000) + "k"
                        }
                    }
                }
            }
        });
    }

    const donutCanvas = document.getElementById("donutChart");
    if (donutCanvas) {
        if (donutChart) {
            donutChart.destroy();
        }
        const categoryData = calculateCategoryExpenses();
        const labels = Object.keys(categoryData).filter(
            category => categoryData[category] > 0
        );
        const values = labels.map(
            category => categoryData[category]
        );
        const colors = labels.map(
            category =>
                getCategory(category)?.color || "#8d99aa"
        );
        donutChart = new Chart(donutCanvas, {
            type: "doughnut",
            data: {
                labels: labels,
                datasets: [
                    {
                        data: values,
                        backgroundColor: colors,
                        borderWidth: 0,
                        spacing: 0,
                        hoverOffset: 3
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 1,
                cutout: "68%",
                animation: {
                    duration: 700,
                    easing: "easeOutQuart"
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        position: "nearest",
                        yAlign: "bottom",
                        xAlign: "center",
                        backgroundColor: "rgba(10, 18, 32, 0.96)",
                        titleColor: "#ffffff",
                        bodyColor: "#d8e0ed",
                        padding: 8,
                        cornerRadius: 6,
                        displayColors: true,
                        boxWidth: 7,
                        boxHeight: 7,
                        boxPadding: 3,
                        titleFont: {
                            size: 10
                        },
                        bodyFont: {
                            size: 10
                        },
                        callbacks: {
                            title: context =>
                                context[0].label,
                            label: context => {
                                const total = values.reduce(
                                    (sum, value) => sum + value,
                                    0
                                );
                                const percentage =
                                    total > 0
                                        ? (context.raw / total * 100).toFixed(1)
                                        : 0;
                                return [
                                    `Amount: ${formatCurrency(context.raw)}`,
                                    `Share: ${percentage}%`
                                ];
                            }
                        }
                    }
                }
            }
        });
    }

    const lineCanvas = document.getElementById("lineChart");
    if (lineCanvas) {
        if (lineChart) {
            lineChart.destroy();
        }
        const data = monthlyData();
        lineChart = new Chart(lineCanvas, {
            type: "line",
            data: {
                labels: data.months,
                datasets: [
                    {
                        label: "Income",
                        data: data.income,
                        borderColor: "#31d17c",
                        backgroundColor: "rgba(49,209,124,.1)",
                        fill: true,
                        tension: 0.4,
                        pointRadius: 3
                    },
                    {
                        label: "Expenses",
                        data: data.expenses,
                        borderColor: "#ff5555",
                        backgroundColor: "rgba(255,85,85,.1)",
                        fill: true,
                        tension: 0.4,
                        pointRadius: 3
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "top"
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        grid: {
                            color: gridColor
                        }
                    }
                }
            }
        });
    }

    const dailyCanvas = document.getElementById("dailyChart");
    if (dailyCanvas) {
        if (dailyChart) {
            dailyChart.destroy();
        }
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const daysInMonth = new Date(
            year,
            month + 1,
            0
        ).getDate();
        const dailyLabels = [];
        const dailySpending = [];
        for (let day = 1; day <= daysInMonth; day++) {
            dailyLabels.push(day);
            let total = 0;
            transactions.forEach(transaction => {
                const date = new Date(transaction.date);
                if (
                    transaction.type === "expense" &&
                    date.getFullYear() === year &&
                    date.getMonth() === month &&
                    date.getDate() === day
                ) {
                    total += Number(transaction.amount);
                }
            });
            dailySpending.push(total);
        }
        dailyChart = new Chart(dailyCanvas, {
            type: "line",
            data: {
                labels: dailyLabels,
                datasets: [
                    {
                        label: "Daily Spending",
                        data: dailySpending,
                        borderColor: "#8f5aff",
                        backgroundColor: "rgba(143,90,255,.12)",
                        fill: true,
                        tension: 0.4,
                        pointRadius: 3
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: gridColor
                        },
                        ticks: {
                            callback: value =>
                                formatCurrency(value)
                        }
                    }
                }
            }
        });
    }
}
function updateAnalyticsStats() {
const expenses = transactions.filter(
transaction => transaction.type === "expense"
);
const total = expenses.reduce(
(sum, transaction) => sum + Number(transaction.amount),
0
);
const average = expenses.length > 0 ? total / expenses.length : 0;
document.getElementById("avgExpense").textContent = formatCurrency(average);
const categoryData = calculateCategoryExpenses();
const highest = Object.entries(categoryData).sort((a, b) => b[1] - a[1])[0];
document.getElementById("highestCategory").textContent = highest ? highest[0] : "None";
document.getElementById("transactionCount").textContent = transactions.length;
const lineCanvas = document.getElementById("lineChart");
if (lineCanvas) {
if (lineChart) {
lineChart.destroy();
}
const data = monthlyData();
lineChart = new Chart(lineCanvas, {
type: "line",
data: {
labels: data.months,
datasets: [
{
label: "Income",
data: data.income,
borderColor: "#31d17c",
backgroundColor: "rgba(49,209,124,.1)",
fill: true,
tension: 0.4,
pointRadius: 3
},
{
label: "Expenses",
data: data.expenses,
borderColor: "#ff5555",
backgroundColor: "rgba(255,85,85,.1)",
fill: true,
tension: 0.4,
pointRadius: 3
}
]
},
options: {
responsive: true,
maintainAspectRatio: false,
plugins: {
legend: {
position: "top"
}
},
scales: {
x: {
grid: {
display: false
}
},
y: {
grid: {
color: gridColor
}
}
}
}
});
}
const dailyCanvas = document.getElementById("dailyChart");
if (dailyCanvas) {
if (dailyChart) {
dailyChart.destroy();
}
const now = new Date();
const year = now.getFullYear();
const month = now.getMonth();
const daysInMonth = new Date(year, month + 1, 0).getDate();
const dailyLabels = [];
const dailySpending = [];
for (let day = 1; day <= daysInMonth; day++) {
dailyLabels.push(day);
let total = 0;
transactions.forEach(transaction => {
const date = new Date(transaction.date);
if (
transaction.type === "expense" &&
date.getFullYear() === year &&
date.getMonth() === month &&
date.getDate() === day
) {
total += Number(transaction.amount);
}
});
dailySpending.push(total);
}
dailyChart = new Chart(dailyCanvas, {
type: "line",
data: {
labels: dailyLabels,
datasets: [
{
label: "Daily Spending",
data: dailySpending,
borderColor: "#8f5aff",
backgroundColor: "rgba(143,90,255,.12)",
fill: true,
tension: 0.4,
pointRadius: 3
}
]
},
options: {
responsive: true,
maintainAspectRatio: false,
plugins: {
legend: {
display: false
}
},
scales: {
x: {
grid: {
display: false
}
},
y: {
beginAtZero: true,
grid: {
color: gridColor
},
ticks: {
callback: value => formatCurrency(value)
}
}
}
}
});
}
}

function updateAnalyticsStats() {
const expenses = transactions.filter(
transaction => transaction.type === "expense"
);
const total = expenses.reduce(
(sum, transaction) => sum + Number(transaction.amount),
0
);
const average = expenses.length > 0 ? total / expenses.length : 0;
document.getElementById("avgExpense").textContent = formatCurrency(average);
const categoryData = calculateCategoryExpenses();
const highest = Object.entries(categoryData).sort((a, b) => b[1] - a[1])[0];
document.getElementById("highestCategory").textContent = highest ? highest[0] : "None";
document.getElementById("transactionCount").textContent = transactions.length;
}

function refreshDashboard() {
updateStats();
renderRecentTransactions();
renderTransactionTable();
renderCategoryList();
renderBudgetOverview();
renderBudgetPage();
updateAnalyticsStats();
renderCharts();
updateNotificationCount();
}

function updateNotificationCount() {
const notificationCount = document.querySelector(".notification-count");
if (!notificationCount) {
return;
}
const notificationsEnabled = localStorage.getItem("spendwiseNotifications");
if (notificationsEnabled === "false") {
notificationCount.textContent = "0";
notificationCount.style.display = "none";
return;
}
let count = 0;
budgets.forEach(budget => {
const spent = transactions
.filter(
transaction =>
transaction.type === "expense" &&
transaction.category === budget.category
)
.reduce(
(sum, transaction) =>
sum + Number(transaction.amount),
0
);
const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
if (percentage >= 80) {
count++;
}
});
goals.forEach(goal => {
const progress = goal.target > 0
? (Number(goal.saved) / Number(goal.target)) * 100
: 0;
if (progress >= 100) {
count++;
}
});
notificationCount.textContent = count;
notificationCount.style.display = count > 0 ? "inline-flex" : "none";
}
function setupNotificationToggle() {
const notificationToggle = document.getElementById("notificationToggle");
if (!notificationToggle) {
return;
}
const savedNotifications = localStorage.getItem("spendwiseNotifications");
if (savedNotifications === null) {
notificationToggle.checked = true;
localStorage.setItem("spendwiseNotifications", "true");
} else {
notificationToggle.checked = savedNotifications === "true";
}
updateNotificationCount();
notificationToggle.addEventListener("change", () => {
const enabled = notificationToggle.checked;
localStorage.setItem("spendwiseNotifications", enabled);
updateNotificationCount();
showToast(
enabled
? "Notifications enabled"
: "Notifications disabled"
);
});
}
function setupCurrency() {
const currencySelect = document.getElementById("currencySelect");
if (!currencySelect) {
return;
}
const savedCurrency = localStorage.getItem("spendwiseCurrency");
const availableCurrencies = Array.from(currencySelect.options).map(
option => option.value
);
if (savedCurrency && availableCurrencies.includes(savedCurrency)) {
currencySelect.value = savedCurrency;
} else {
currencySelect.value = "INR";
localStorage.setItem("spendwiseCurrency", "INR");
}
currencySelect.addEventListener("change", () => {
const currency = currencySelect.value;
if (!availableCurrencies.includes(currency)) {
showToast("Invalid currency selected");
currencySelect.value = "INR";
return;
}
localStorage.setItem("spendwiseCurrency", currency);
updateStats();
renderRecentTransactions();
renderTransactionTable();
renderCategoryList();
renderBudgetOverview();
renderBudgetPage();
renderGoals();
updateAnalyticsStats();
generateReport();
renderCharts();
showToast(`Currency changed to ${currency}`);
});
}
function setupRememberTheme() {
const rememberTheme = document.getElementById("rememberThemeToggle");
if (!rememberTheme) {
return;
}
const savedSetting = localStorage.getItem("spendwiseRememberTheme");
if (savedSetting === null) {
rememberTheme.checked = true;
localStorage.setItem("spendwiseRememberTheme", "true");
} else {
rememberTheme.checked = savedSetting === "true";
}
rememberTheme.addEventListener("change", () => {
const enabled = rememberTheme.checked;
localStorage.setItem("spendwiseRememberTheme", enabled);
if (!enabled) {
localStorage.removeItem("spendwiseTheme");
} else {
const currentTheme = document.body.classList.contains("light")
? "light"
: "dark";
localStorage.setItem("spendwiseTheme", currentTheme);
}
showToast(
enabled
? "Theme preference will be remembered"
: "Theme preference will not be remembered"
);
});
}
function initializeApp() {
populateCategories();
setupNavigation();
setupTheme();
setupMobileMenu();
setupNotificationToggle();
setupCurrency();
setupRememberTheme();
setupFilters();
setupModal();
setupTypeTabs();
setupBudgetButton();
setupGoalButton();
const exportCsvBtn = document.getElementById("exportCsvBtn");
if (exportCsvBtn) {
exportCsvBtn.addEventListener("click", exportCSV);
}
const importCsv = document.getElementById("importCsv");
if (importCsv) {
importCsv.addEventListener("change", importCSV);
}
updateDateLabel();
setupDatePicker();
refreshDashboard();
}
document.addEventListener("DOMContentLoaded", initializeApp);
let goals = JSON.parse(localStorage.getItem("spendwiseGoals")) || [];
function saveGoals() {
localStorage.setItem("spendwiseGoals", JSON.stringify(goals));
}
function renderGoals() {
const totalGoals = document.getElementById("totalGoals");
const totalSaved = document.getElementById("totalSaved");
const totalTarget = document.getElementById("totalTarget");
if (totalGoals) {
totalGoals.textContent = goals.length;
}
if (totalSaved) {
totalSaved.textContent = formatCurrency(
goals.reduce(
(sum, goal) => sum + Number(goal.saved),
0
)
);
}
if (totalTarget) {
totalTarget.textContent = formatCurrency(
goals.reduce(
(sum, goal) => sum + Number(goal.target),
0
)
);
}
const goalGrid = document.getElementById("goalGrid");
if (!goalGrid) {
return;
}
goalGrid.innerHTML = "";
if (goals.length === 0) {
goalGrid.innerHTML = `             <div class="empty-goals">                 <div>🎯</div>                 <strong>No financial goals yet</strong>                 <p>Create your first goal and start tracking your progress.</p>             </div>
        `;
return;
}
goals.forEach(goal => {
const progress = Math.min(
(Number(goal.saved) / Number(goal.target)) * 100,
100
);
const remaining = Math.max(
Number(goal.target) - Number(goal.saved),
0
);
const card = document.createElement("div");
card.className = "goal-card";
card.innerHTML = `            <div class="goal-header">                 <div class="goal-icon">
                    ${goal.icon || "🎯"}                 </div>                 <div class="goal-title">                     <strong>${escapeHTML(goal.name)}</strong>                     <small>Target: ${formatCurrency(goal.target)}</small>                 </div>                 <div class="goal-actions">                     <button
                        class="action-btn"
                        onclick="editGoal(${goal.id})"
                        title="Edit goal"                     >
                        ✏️                     </button>                     <button
                        class="goal-delete"
                        onclick="deleteGoal(${goal.id})"
                        title="Delete goal"                     >
                        🗑️                     </button>                 </div>             </div>             <div class="goal-amounts">                 <strong>${formatCurrency(goal.saved)}</strong>                 <span>${progress.toFixed(0)}%</span>             </div>             <div class="progress">                 <i style="width:${progress}%;"></i>             </div>             <div class="goal-footer">                 <span>
                    ${
                        progress >= 100
                            ? "🎉 Goal completed!"
                            :`${formatCurrency(remaining)} remaining`                     }                 </span>                 <button
                    class="add-savings-btn"
                    onclick="addGoalSavings(${goal.id})"                 >                     + Add Savings                 </button>             </div>
        `;
goalGrid.appendChild(card);
});
}
function addGoal() {
const name = prompt("Enter your financial goal name:");
if (!name || !name.trim()) {
return;
}
const target = Number(prompt("Enter your target amount:"));
if (!target || target <= 0) {
showToast("Please enter a valid target amount");
return;
}
const saved = Number(prompt("How much have you already saved?")) || 0;
if (saved < 0) {
showToast("Invalid savings amount");
return;
}
const icons = [
"🎯",
"🏠",
"🚗",
"✈️",
"💻",
"🎓",
"💰"
];
const icon = icons[Math.floor(Math.random() * icons.length)];
goals.push({
id: Date.now(),
name: name.trim(),
target: target,
saved: saved > target ? target : saved,
icon: icon
});
saveGoals();
renderGoals();
updateNotificationCount();
showToast("Financial goal created successfully");
}
function addGoalSavings(id) {
const goal = goals.find(item => item.id === id);
if (!goal) {
return;
}
const amount = Number(prompt(`Add savings to "${goal.name}":`));
if (!amount || amount <= 0) {
return;
}
goal.saved = Math.min(
Number(goal.saved) + amount,
Number(goal.target)
);
saveGoals();
renderGoals();
if (
Number(goal.saved) >=
Number(goal.target)
) {
showToast("🎉 Financial goal completed!");
} else {
showToast("Savings added successfully");
}
}

function editGoal(id) {

    const goal =
        goals.find(
            item =>
                item.id === id
        );

    if (!goal) {
        return;
    }


    const newName =
        prompt(
            "Enter goal name:",
            goal.name
        );


    if (!newName || !newName.trim()) {

        showToast(
            "Please enter a valid goal name"
        );

        return;
    }


    const newTarget =
        Number(
            prompt(
                "Enter target amount:",
                goal.target
            )
        );


    if (
        !newTarget ||
        newTarget <= 0
    ) {

        showToast(
            "Please enter a valid target amount"
        );

        return;
    }


    if (newTarget < Number(goal.saved)) {

        showToast(
            "Target cannot be less than saved amount"
        );

        return;
    }


    goal.name =
        newName.trim();

    goal.target =
        newTarget;


    saveGoals();

    renderGoals();
    updateNotificationCount();
    showToast(
        "Goal updated successfully"
    );

}

/* =========================================================
   DELETE GOAL
   ========================================================= */

function deleteGoal(id) {

    const confirmed =
        confirm(
            "Delete this financial goal?"
        );


    if (!confirmed) {
        return;
    }


    goals =
        goals.filter(
            goal =>
                goal.id !== id
        );


    saveGoals();

    renderGoals();
updateNotificationCount();
    showToast(
        "Goal deleted successfully"
    );

}


/* =========================================================
   GOAL BUTTON
   ========================================================= */

function setupGoalButton() {

    const button =
        document.getElementById(
            "addGoalBtn"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        addGoal
    );

}
/* =========================================================
   DELETE ALL GOALS
   ========================================================= */

function deleteAllGoals() {

    if (goals.length === 0) {

        showToast(
            "No financial goals to delete"
        );

        return;
    }


    const confirmed =
        confirm(
            `Are you sure you want to delete ALL ${goals.length} financial goals?\n\n` +
            "This action cannot be undone."
        );


    if (!confirmed) {

        return;
    }


    goals = [];


    saveGoals();


    renderGoals();


    updateNotificationCount();


    showToast(
        "All financial goals deleted successfully"
    );

}
 /* =========================================================
    REPORTS
    ========================================================= */

function generateReport() {

    const totals =
        calculateTotals();

    const categoryData =
        calculateCategoryExpenses();

    const topCategory =
        Object.entries(categoryData)
            .sort((a, b) => b[1] - a[1])[0];


    const reportDate =
        new Date().toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );


    const reportHTML = `

        <div class="report-summary">

            <div class="report-card">

                <span>Total Income</span>

                <strong class="income-text">
                    ${formatCurrency(totals.income)}
                </strong>

            </div>


            <div class="report-card">

                <span>Total Expenses</span>

                <strong class="expense-text">
                    ${formatCurrency(totals.expenses)}
                </strong>

            </div>


            <div class="report-card">

                <span>Balance</span>

                <strong>
                    ${formatCurrency(totals.balance)}
                </strong>

            </div>


            <div class="report-card">

                <span>Savings Rate</span>

                <strong>
                    ${totals.savingsRate.toFixed(1)}%
                </strong>

            </div>

        </div>


        <div class="report-section">

            <div class="report-section-header">

                <div>

                    <h3>
                        Spending Summary
                    </h3>

                    <p>
                        Generated ${reportDate}
                    </p>

                </div>
<div style="display:flex; gap:10px; flex-wrap:wrap;">

    <button
        class="primary-btn"
        onclick="downloadReport()"
    >
        ⬇ Download Report
    </button>

    <button
        class="primary-btn"
        onclick="printReport()"
    >
        🖨 Print / Save PDF
    </button>

</div>
                

            </div>


            <div class="report-details">

                <div>

                    <span>
                        Transactions
                    </span>

                    <strong>
                        ${transactions.length}
                    </strong>

                </div>


                <div>

                    <span>
                        Average Expense
                    </span>

                    <strong>
                        ${
                            formatCurrency(
                                totals.expenses /
                                Math.max(
                                    transactions.filter(
                                        t =>
                                            t.type ===
                                            "expense"
                                    ).length,
                                    1
                                )
                            )
                        }
                    </strong>

                </div>


                <div>

                    <span>
                        Highest Spending Category
                    </span>

                    <strong>
                        ${
                            topCategory
                                ? topCategory[0]
                                : "None"
                        }
                    </strong>

                </div>

            </div>

        </div>


        <div class="report-section">

            <h3>
                Category Breakdown
            </h3>


            <div class="report-category-list">

                ${
                    Object.entries(categoryData)
                        .filter(
                            ([, amount]) =>
                                amount > 0
                        )
                        .sort(
                            (a, b) =>
                                b[1] - a[1]
                        )
                        .map(
                            ([category, amount]) => {

                                const percentage =
                                    totals.expenses > 0
                                        ? (
                                            amount /
                                            totals.expenses
                                        ) * 100
                                        : 0;

                                return `

                                    <div class="report-category">

                                        <div>

                                            <span>
                                                ${category}
                                            </span>

                                            <strong>
                                                ${formatCurrency(
                                                    amount
                                                )}
                                            </strong>

                                        </div>

                                        <div class="report-bar">

                                            <i style="
                                                width:${percentage}%
                                            "></i>

                                        </div>

                                    </div>

                                `;

                            }
                        )
                        .join("")
                }

            </div>

        </div>

    `;


    const reportContainer =
        document.getElementById(
            "reportContent"
        );


    if (reportContainer) {

        reportContainer.innerHTML =
            reportHTML;

    }

}


/* =========================================================
   DOWNLOAD REPORT
   ========================================================= */

function downloadReport() {

    const totals =
        calculateTotals();


    const categoryData =
        calculateCategoryExpenses();


    let report = "";

    report += "SPENDWISE FINANCIAL REPORT\n";

    report +=
        "====================================\n\n";


    report +=
        `Generated: ${
            new Date().toLocaleDateString(
                "en-IN"
            )
        }\n\n`;


    report +=
        `Total Income: ${
            formatCurrency(
                totals.income
            )
        }\n`;


    report +=
        `Total Expenses: ${
            formatCurrency(
                totals.expenses
            )
        }\n`;


    report +=
        `Balance: ${
            formatCurrency(
                totals.balance
            )
        }\n`;


    report +=
        `Savings Rate: ${
            totals.savingsRate.toFixed(1)
        }%\n\n`;


    report +=
        "CATEGORY BREAKDOWN\n";

    report +=
        "====================================\n";


    Object.entries(categoryData)
        .filter(
            ([, amount]) =>
                amount > 0
        )
        .sort(
            (a, b) =>
                b[1] - a[1]
        )
        .forEach(
            ([category, amount]) => {

                report +=
                    `${category}: ${
                        formatCurrency(amount)
                    }\n`;

            }
        );


    report += "\nTRANSACTIONS\n";

    report +=
        "====================================\n";


    transactions.forEach(transaction => {

        report +=
            `${transaction.date} | ` +
            `${transaction.description} | ` +
            `${transaction.category} | ` +
            `${transaction.type} | ` +
            `${formatCurrency(
                transaction.amount
            )}\n`;

    });


    const blob =
        new Blob(
            [report],
            {
                type:
                    "text/plain;charset=utf-8"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "spendwise-financial-report.txt";


    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);


    URL.revokeObjectURL(url);


    showToast(
        "Financial report downloaded"
    );

}
/* =========================================================
   PRINT REPORT
   ========================================================= */

function printReport() {

    const reportContent =
        document.getElementById("reportContent");

    if (!reportContent) {
        return;
    }

    const printWindow =
        window.open("", "_blank");

    if (!printWindow) {

        showToast(
            "Please allow pop-ups to print the report"
        );

        return;
    }

    printWindow.document.write(`
        <!DOCTYPE html>

        <html>

        <head>

            <title>SpendWise Financial Report</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    padding: 40px;
                    color: #222;
                    background: white;
                }

                h1 {
                    margin-bottom: 5px;
                }

                h3 {
                    margin-top: 30px;
                }

                .report-summary {
                    display: grid;
                    grid-template-columns:
                        repeat(4, 1fr);
                    gap: 15px;
                    margin: 25px 0;
                }

                .report-card {
                    border: 1px solid #ddd;
                    padding: 18px;
                    border-radius: 10px;
                }

                .report-card span {
                    display: block;
                    color: #666;
                    margin-bottom: 8px;
                }

                .report-card strong {
                    font-size: 20px;
                }

                .report-section {
                    margin-top: 25px;
                }

                .report-details {
                    display: grid;
                    grid-template-columns:
                        repeat(3, 1fr);
                    gap: 15px;
                }

                .report-details div {
                    border: 1px solid #ddd;
                    padding: 15px;
                    border-radius: 8px;
                }

                .report-details span {
                    display: block;
                    color: #666;
                    margin-bottom: 6px;
                }

                .report-category {
                    margin: 15px 0;
                }

                .report-category > div:first-child {
                    display: flex;
                    justify-content:
                        space-between;
                    margin-bottom: 6px;
                }

                .report-bar {
                    height: 8px;
                    background: #eee;
                    border-radius: 10px;
                    overflow: hidden;
                }

                .report-bar i {
                    display: block;
                    height: 100%;
                    background: #8f5aff;
                }

                button {
                    display: none;
                }

                @media print {

                    body {
                        padding: 20px;
                    }

                }

            </style>

        </head>

        <body>

            <h1>SpendWise Financial Report</h1>

            <p>
                Generated:
                ${new Date().toLocaleDateString("en-IN")}
            </p>

            ${reportContent.innerHTML}

        </body>

        </html>
    `);

    printWindow.document.close();

    printWindow.focus();

    setTimeout(() => {

        printWindow.print();

        printWindow.close();

    }, 500);

}
   /* =========================================================
   DELETE ALL TRANSACTIONS
   ========================================================= */
function deleteAllTransactions() {

    if (transactions.length === 0) {

        showToast("No transactions to delete");

        return;
    }


    const confirmed = confirm(
        `Are you sure you want to delete ALL ${transactions.length} transactions?\n\n` +
        "This action cannot be undone."
    );


    if (!confirmed) {
        return;
    }


    transactions = [];


    saveData();


    refreshDashboard();


    showToast(
        "All transactions deleted successfully"
    );

}
/* =========================================================
   RESET ALL APP DATA
   ========================================================= */

function resetAllData() {

    const confirmed =
        confirm(
            "Are you sure you want to reset SpendWise?\n\n" +
            "All your transactions, budgets and financial goals " +
            "will be deleted and the app will return to its default data.\n\n" +
            "This action cannot be undone."
        );


    if (!confirmed) {
        return;
    }


    /* ================================
       RESET MAIN DATA
    ================================= */

    transactions =
        JSON.parse(
            JSON.stringify(
                defaultTransactions
            )
        );


    budgets =
        JSON.parse(
            JSON.stringify(
                defaultBudgets
            )
        );


    goals = [];


    /* ================================
       RESET SETTINGS
    ================================= */

    localStorage.removeItem(
        "spendwiseTransactions"
    );

    localStorage.removeItem(
        "spendwiseBudgets"
    );

    localStorage.removeItem(
        "spendwiseGoals"
    );


    localStorage.setItem(
        "spendwiseCurrency",
        "INR"
    );


    localStorage.setItem(
        "spendwiseNotifications",
        "true"
    );


    localStorage.setItem(
        "spendwiseRememberTheme",
        "true"
    );


    localStorage.removeItem(
        "spendwiseTheme"
    );


    /* ================================
       REFRESH APPLICATION
    ================================= */

    const notificationToggle =
        document.getElementById(
            "notificationToggle"
        );

    if (notificationToggle) {

        notificationToggle.checked =
            true;

    }


    const currencySelect =
        document.getElementById(
            "currencySelect"
        );

    if (currencySelect) {

        currencySelect.value =
            "INR";

    }


    const rememberTheme =
        document.getElementById(
            "rememberThemeToggle"
        );

    if (rememberTheme) {

        rememberTheme.checked =
            true;

    }


    document.body.classList.remove(
        "light"
    );


    saveData();

    saveGoals();

    refreshDashboard();


    showToast(
        "SpendWise has been reset successfully"
    );

}
