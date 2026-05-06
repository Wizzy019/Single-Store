const signup = async () => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password")
        .value;
    const role = document.getElementById("role").value.trim();
    const btn = document.querySelector(".register-btn");
    const feedback = document.querySelector(".authFeedback");
    if (!name || !email || !password || !role) {
        feedback.textContent = "Fill all fields.";
        return;
    }
    try {
        btn.disabled = true;
        btn.textContent = "Creating...";
        feedback.textContent = "Processing signup...";
        feedback.classList.remove("success", "error");
        const res = await fetch("https://single-store-api.onrender.com/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, password, role }),
        });
        let data = {};
        try {
            data = await res.json();
        }
        catch (_a) {
            data = {};
        }
        if (res.ok) {
            feedback.textContent = "Signup successful!";
            feedback.classList.remove("success", "error");
            feedback.classList.add("success");
            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("password").value = "";
            document.getElementById("role").value = "";
        }
        else {
            feedback.textContent = data.message || data.detail || "Signup failed.";
            feedback.classList.remove("success", "error");
            feedback.classList.add("error");
        }
    }
    catch (error) {
        console.error(error);
        feedback.textContent = "Network error. Try again.";
        feedback.classList.remove("success", "error");
    }
    finally {
        btn.disabled = false;
        btn.textContent = "Sign Up";
    }
};
window.signup = signup;
const login = async () => {
    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");
    const btn = document.querySelector(".login-btn");
    const feedback = document.querySelector(".authFeedback");
    if (!email || !password) {
        feedback.textContent = "Fill all fields.";
        return;
    }
    try {
        btn.disabled = true;
        btn.textContent = "Logging in...";
        feedback.textContent = "Processing login...";
        feedback.classList.remove("success", "error");
        const res = await fetch("https://single-store-api.onrender.com/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                username: email.value,
                password: password.value,
            }),
        });
        let data = {};
        try {
            data = await res.json();
        }
        catch (_a) {
            data = {};
        }
        if (res.ok) {
            feedback.textContent = "Login Successfull";
            feedback.classList.remove("succes", "error");
            feedback.classList.add("success");
            localStorage.setItem("token", data.token || data.access_token || "");
            document.getElementById("loginEmail").value = "";
            document.getElementById("loginPassword").value = "";
        }
        else {
            feedback.textContent =
                data.message || data.detail || "Invalid login details.";
            feedback.classList.add("error");
        }
    }
    catch (error) {
        console.error("Login error:", error);
        feedback.textContent = "Network error. Try again.";
        feedback.classList.add("error");
    }
    finally {
        btn.disabled = false;
        btn.textContent = "Login";
    }
};
window.login = login;
// FUNCTION postProduct
const addProduct = async () => {
    // 2. Get input values:
    const name = document.getElementById("productName").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const stock = Number(document.getElementById("productStock").value);
    const description = document.getElementById("productDescription").value.trim();
    // 3. Get UI elements:
    const btn = document.querySelector(".add-product-btn");
    const feedback = document.querySelector(".productFeedback");
    // 4. Validate inputs:
    if (!name || description === "") {
        feedback.textContent = "Fill all fields";
        return;
    }
    if (isNaN(price) || isNaN(stock)) {
        feedback.textContent = "Price and stock must be valid numbers";
        return;
    }
    // 5. Set loading state:
    try {
        btn.disabled = true;
        btn.textContent = "Adding Product...";
        feedback.classList.remove("success", "error");
        feedback.textContent = "Submitting product...";
        // 6. Send request:
        const res = await fetch("https://single-store-api.onrender.com/products", {
            method: "POST",
            headers: {
                "content-Type": "application/json",
            },
            body: JSON.stringify({ name, price, stock, description }),
        });
        let data = [];
        // 8. Try to parse response data
        try {
            data = await res.json();
        }
        catch (_a) {
            data = [];
        }
        if (res.ok) {
            feedback.textContent = "Product Added Successfully";
            feedback.classList.remove("success", "error");
            feedback.classList.add("success");
            document.getElementById("productName").value = "";
            document.getElementById("productPrice").value = "";
            document.getElementById("productStock").value = "";
            document.getElementById("productDescription").value = "";
        }
        else {
            feedback.textContent =
                data.message || data.details || "Failed to add Product";
            feedback.classList.remove("success", "error");
            feedback.classList.add("error");
        }
    }
    catch (error) {
        console.error("error adding product", error);
        feedback.textContent = "Network error. Try again ...";
        feedback.classList.remove("success", "error");
        feedback.classList.add("error");
    }
    finally {
        btn.disabled = false;
        btn.textContent = "Add Product";
    }
};
window.addProduct = addProduct;
export {};
//# sourceMappingURL=app.js.map