const money = (amount) => `Rs. ${amount.toLocaleString("en-IN")}`;

// Assignment 1: E-Commerce Filter
const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 1000, inStock: true, popularity: 95 },
    { id: 2, name: "Phone", category: "Electronics", price: 500, inStock: false, popularity: 90 },
    { id: 3, name: "Headphones", category: "Electronics", price: 120, inStock: true, popularity: 80 },
    { id: 4, name: "Shoes", category: "Fashion", price: 80, inStock: true, popularity: 75 },
    { id: 5, name: "T-Shirt", category: "Fashion", price: 25, inStock: true, popularity: 70 },
    { id: 6, name: "Chair", category: "Home", price: 150, inStock: true, popularity: 65 }
];

const filterProducts = (items, category) => items.filter(({ category: productCategory, price }) => {
    const categoryMatches = category === "All" || productCategory === category;
    const priceInRange = price >= 20 && price <= 1000;

    return categoryMatches && priceInRange;
});

const formatProducts = (items) => items.map(({ id, name, category, price, inStock, popularity }) => ({
    id,
    name,
    category,
    originalPrice: price,
    discountPrice: price - price * 0.1,
    inStock,
    popularity
}));

const sortProducts = (items, sortBy) => [...items].sort((first, second) => {
    if (sortBy === "priceLow") return first.discountPrice - second.discountPrice;
    if (sortBy === "priceHigh") return second.discountPrice - first.discountPrice;

    return second.popularity - first.popularity;
});

const showProducts = () => {
    const category = document.getElementById("productCategory").value;
    const sortBy = document.getElementById("productSort").value;
    const productList = document.getElementById("productList");
    const finalProducts = sortProducts(formatProducts(filterProducts(products, category)), sortBy);

    productList.innerHTML = finalProducts.map(({ name, category, originalPrice, discountPrice, inStock, popularity }) => `
        <article class="card">
            <h4>${name}</h4>
            <p><strong>Category:</strong> ${category}</p>
            <p><strong>Original Price:</strong> ${money(originalPrice)}</p>
            <p><strong>After Discount:</strong> ${money(discountPrice)}</p>
            <p><strong>Popularity:</strong> ${popularity}</p>
            <span class="tag ${inStock ? "available" : "unavailable"}">${inStock ? "In Stock" : "Out of Stock"}</span>
        </article>
    `).join("");
};

// Assignment 2: Data Analytics Dashboard
const sales = [
    { id: 1, region: "North", product: "A", amount: 100, month: "Jan" },
    { id: 2, region: "North", product: "B", amount: 150, month: "Jan" },
    { id: 3, region: "South", product: "A", amount: 200, month: "Jan" },
    { id: 4, region: "East", product: "C", amount: 180, month: "Feb" },
    { id: 5, region: "West", product: "A", amount: 250, month: "Feb" },
    { id: 6, region: "South", product: "B", amount: 130, month: "Feb" },
    { id: 7, region: "North", product: "A", amount: 170, month: "Mar" },
    { id: 8, region: "East", product: "C", amount: 220, month: "Mar" }
];

const groupSalesByRegionAndProduct = (items) => items.reduce((result, { region, product, amount }) => {
    const oldRegion = result[region] || {};

    return {
        ...result,
        [region]: {
            ...oldRegion,
            [product]: (oldRegion[product] || 0) + amount
        }
    };
}, {});

const groupSalesByRegion = (items) => items.reduce((result, { region, amount }) => ({
    ...result,
    [region]: (result[region] || 0) + amount
}), {});

const groupSalesByProduct = (items) => items.reduce((result, { product, amount }) => ({
    ...result,
    [product]: (result[product] || 0) + amount
}), {});

const getTopProducts = (items) => Object.entries(groupSalesByProduct(items))
    .map(([product, total]) => ({ product, total }))
    .sort((first, second) => second.total - first.total)
    .slice(0, 3);

const getGrowthTrends = (items) => items.reduce((result, { month, amount }) => ({
    ...result,
    [month]: (result[month] || 0) + amount
}), {});

const showSalesAnalytics = () => {
    const salesOutput = document.getElementById("salesOutput");
    const groupedSales = groupSalesByRegionAndProduct(sales);
    const regionTotals = groupSalesByRegion(sales);
    const productTotals = groupSalesByProduct(sales);
    const topProducts = getTopProducts(sales);
    const growthTrends = getGrowthTrends(sales);

    salesOutput.innerHTML = `
        <article class="card">
            <h4>Grouped by Region and Product</h4>
            ${Object.entries(groupedSales).map(([region, products]) => `
                <p><strong>${region}</strong></p>
                ${Object.entries(products).map(([product, total]) => `<p>Product ${product}: ${money(total)}</p>`).join("")}
            `).join("")}
        </article>
        <article class="card">
            <h4>Total by Region</h4>
            ${Object.entries(regionTotals).map(([region, total]) => `<p>${region}: ${money(total)}</p>`).join("")}
        </article>
        <article class="card">
            <h4>Total by Product</h4>
            ${Object.entries(productTotals).map(([product, total]) => `<p>Product ${product}: ${money(total)}</p>`).join("")}
        </article>
        <article class="card">
            <h4>Top 3 Products</h4>
            ${topProducts.map(({ product, total }, index) => `<p>${index + 1}. Product ${product}: ${money(total)}</p>`).join("")}
        </article>
        <article class="card">
            <h4>Growth Trends</h4>
            ${Object.entries(growthTrends).map(([month, total]) => `<p>${month}: ${money(total)}</p>`).join("")}
        </article>
    `;
};

// Assignment 3: API Response Handler
const apiResponse = {
    status: 200,
    data: {
        users: [
            { user_id: 1, user_name: "John", user_email: "john@example.com", created_at: "2026-05-20", last_login: "2026-05-28" },
            { user_id: 2, user_name: "Priya", user_email: "priya@example.com", created_at: "2026-05-27", last_login: null },
            { user_id: 3, user_name: "Sam", user_email: "sam@example.com", created_at: "2026-05-10", last_login: "2026-05-25" }
        ]
    }
};

const prepareApiUsers = ({ status, data: { users } }) => {
    if (status !== 200) return [];

    return users.map(({ user_id, user_name, user_email, created_at, last_login }) => ({
        id: user_id,
        name: user_name,
        email: user_email,
        createdAt: created_at,
        lastLogin: last_login || "Never",
        isNew: created_at >= "2026-05-25",
        isActive: Boolean(last_login)
    }));
};

const showApiUsers = () => {
    const apiOutput = document.getElementById("apiOutput");
    const apiUsers = prepareApiUsers(apiResponse);

    apiOutput.innerHTML = apiUsers.map(({ name, email, createdAt, lastLogin, isNew, isActive }) => `
        <article class="card">
            <h4>${name}</h4>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Created:</strong> ${createdAt}</p>
            <p><strong>Last Login:</strong> ${lastLogin}</p>
            <p><strong>New User:</strong> ${isNew ? "Yes" : "No"}</p>
            <span class="status ${isActive ? "active" : "inactive"}">${isActive ? "Active" : "Inactive"}</span>
        </article>
    `).join("");
};

// Assignment 4: State Management
const state = {
    user: {
        id: 1,
        name: "John",
        preferences: {
            theme: "dark"
        }
    },
    todos: [
        { id: 1, title: "Learn ES6", done: false },
        { id: 2, title: "Practice spread operator", done: false }
    ]
};

const updateUserPreference = (oldState, theme) => ({
    ...oldState,
    user: {
        ...oldState.user,
        preferences: {
            ...oldState.user.preferences,
            theme
        }
    }
});

const toggleTodo = (oldState, todoId) => ({
    ...oldState,
    todos: oldState.todos.map((todo) => (
        todo.id === todoId ? { ...todo, done: !todo.done } : todo
    ))
});

const addTodo = (oldState, todo) => ({
    ...oldState,
    todos: [...oldState.todos, todo]
});

const showStateOutput = () => {
    const stateOutput = document.getElementById("stateOutput");
    const changedThemeState = updateUserPreference(state, "light");
    const toggledTodoState = toggleTodo(changedThemeState, 1);
    const finalState = addTodo(toggledTodoState, { id: 3, title: "Build dashboard", done: false });
    const originalNotChanged = state.user.preferences.theme === "dark" && state.todos.length === 2;

    stateOutput.innerHTML = `
        <article class="card">
            <h4>Original State</h4>
            <p>Theme: ${state.user.preferences.theme}</p>
            <p>Total Todos: ${state.todos.length}</p>
        </article>
        <article class="card">
            <h4>Updated State</h4>
            <p>Theme: ${finalState.user.preferences.theme}</p>
            ${finalState.todos.map(({ title, done }) => `<p>${done ? "Done" : "Pending"}: ${title}</p>`).join("")}
        </article>
        <article class="card">
            <h4>Mutation Check</h4>
            <p class="note">Original state changed? ${originalNotChanged ? "No" : "Yes"}</p>
        </article>
    `;
};

// Assignment 5: User Management Dashboard
const usersFromApi = [
    { id: 1, firstName: "Aarav", lastName: "Sharma", department: "Engineering", role: "Frontend Developer", salary: 55000, isActive: true },
    { id: 2, firstName: "Meera", lastName: "Patel", department: "HR", role: "HR Manager", salary: 47000, isActive: true },
    { id: 3, firstName: "Rohan", lastName: "Verma", department: "Sales", role: "Sales Executive", salary: 42000, isActive: false },
    { id: 4, firstName: "Ananya", lastName: "Rao", department: "Engineering", role: "Backend Developer", salary: 62000, isActive: true },
    { id: 5, firstName: "Kabir", lastName: "Singh", department: "Marketing", role: "Content Strategist", salary: 39000, isActive: true },
    { id: 6, firstName: "Nisha", lastName: "Gupta", department: "Sales", role: "Sales Lead", salary: 51000, isActive: false }
];

const fetchUsers = () => new Promise((resolve) => {
    setTimeout(() => resolve(usersFromApi), 400);
});

const formatUser = ({ id, firstName, lastName, department, role, salary, isActive }) => ({
    id,
    fullName: `${firstName} ${lastName}`,
    department,
    role,
    yearlySalary: salary * 12,
    status: isActive ? "Active" : "Inactive"
});

const updateUserStatus = (users, userId, newStatus) => users.map((user) => (
    user.id === userId ? { ...user, status: newStatus } : user
));

const filterUsers = (users, department, status) => users.filter((user) => {
    const departmentMatches = department === "All" || user.department === department;
    const statusMatches = status === "All" || user.status === status;

    return departmentMatches && statusMatches;
});

const getDepartmentSummary = (users) => users.reduce((summary, { department, yearlySalary }) => {
    const oldSummary = summary[department] || { count: 0, totalSalary: 0 };

    return {
        ...summary,
        [department]: {
            count: oldSummary.count + 1,
            totalSalary: oldSummary.totalSalary + yearlySalary
        }
    };
}, {});

const showUsers = (users) => {
    const userList = document.getElementById("userList");

    userList.innerHTML = users.map(({ fullName, department, role, yearlySalary, status }) => `
        <article class="card">
            <h4>${fullName}</h4>
            <p><strong>Department:</strong> ${department}</p>
            <p><strong>Role:</strong> ${role}</p>
            <p><strong>Yearly Salary:</strong> ${money(yearlySalary)}</p>
            <span class="status ${status.toLowerCase()}">${status}</span>
        </article>
    `).join("");
};

const showSummary = (summary) => {
    const summaryList = document.getElementById("summaryList");

    summaryList.innerHTML = Object.entries(summary).map(([department, { count, totalSalary }]) => `
        <article class="card">
            <h4>${department}</h4>
            <p>Total Users: ${count}</p>
            <p>Total Yearly Salary: ${money(totalSalary)}</p>
        </article>
    `).join("");
};

const startUserDashboard = async () => {
    const apiUsers = await fetchUsers();
    const displayUsers = apiUsers.map(formatUser);
    const finalUsers = updateUserStatus(displayUsers, 3, "Active");
    const departmentFilter = document.getElementById("departmentFilter");
    const statusFilter = document.getElementById("statusFilter");

    const renderDashboard = () => {
        const filteredUsers = filterUsers(finalUsers, departmentFilter.value, statusFilter.value);
        const summary = getDepartmentSummary(filteredUsers);

        showUsers(filteredUsers);
        showSummary(summary);
        console.log("Assignment 5 Users:", filteredUsers);
        console.log("Assignment 5 Summary:", summary);
    };

    departmentFilter.addEventListener("change", renderDashboard);
    statusFilter.addEventListener("change", renderDashboard);
    renderDashboard();
};

const startApp = () => {
    document.getElementById("productCategory").addEventListener("change", showProducts);
    document.getElementById("productSort").addEventListener("change", showProducts);

    showProducts();
    showSalesAnalytics();
    showApiUsers();
    showStateOutput();
    startUserDashboard();
};

startApp();
