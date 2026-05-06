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
    console.log("product form");
    // 2. Get input values:
    const name = document.getElementById("productName");
    const price = document.getElementById("productPrice");
    const stock = document.getElementById("productStock");
    const description = document.getElementById("productDescrription");
    // 3. Get UI elements:
    const btn = document.querySelector(".add-product-btn");
    const feedback = document.querySelector(".productFeedback");
    // 4. Validate inputs:
    if (!name || !price || !stock || !description) {
        feedback.textContent = "Fill all fields";
        return;
    }
    //    IF price OR stock is not a valid number
    //       SHOW "Invalid number input"
    //       STOP function
    // 5. Set loading state:
    //    - disable button
    //    - change button text to "Adding product..."
    //    - remove previous success/error styles
    //    - show "Submitting product..."
    // 6. Send request:
    //    - make POST request to "/products"
    //    - set header: Content-Type = application/json
    //    - send body:
    //        {
    //          name: name,
    //          price: price,
    //          stock: stock,
    //          description: description
    //        }
    // 7. Wait for response
    // 8. Try to parse response data
    // 9. IF response is successful:
    //       - show "Product added successfully"
    //       - add success style
    //       - clear all input fields
    //    ELSE:
    //       - show error message from backend OR "Failed to add product"
    //       - add error style
    // 10. IF network error occurs:
    //       - show "Network error. Try again."
    // 11. Finally:
    //       - enable button
    //       - reset button text to "Add Product"
    // END FUNCTION
};
window.addProduct = addProduct;
export {};
//# sourceMappingURL=app.js.map