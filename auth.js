
import { supabase } from "./supabase.js";

// REGISTER

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;
        const confirm = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (password !== confirm) {
            message.textContent = "Passwords do not match.";
            return;
        }

        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                emailRedirectTo: window.location.origin + "/login.html"
            }
        });

        if (error) {
            message.textContent = error.message;
        } else if (data.session) {
            window.location.href = "index.html";
        } else {
            message.textContent =
                "Registration successful! Please check your email to confirm your account.";
        }
    });
}


// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            message.textContent = error.message;
        } else {
            window.location.href = "index.html";
        }
    });
}


// SEND PASSWORD RESET EMAIL

const resetEmailForm = document.getElementById("resetEmailForm");

if (resetEmailForm) {
    resetEmailForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("resetEmail").value;
        const message = document.getElementById("resetMessage");

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + "/reset-password.html"
        });

        message.textContent = error
            ? error.message
            : "Reset link sent. Please check your email.";
    });
}


// CHECK FOR PASSWORD RESET LINK

const newPasswordForm = document.getElementById("newPasswordForm");

if (newPasswordForm) {
    const { data } = await supabase.auth.getSession();

    if (data.session) {
        newPasswordForm.classList.remove("hidden");

        if (resetEmailForm) {
            resetEmailForm.classList.add("hidden");
        }
    }

    newPasswordForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const password = document.getElementById("newPassword").value;
        const message = document.getElementById("resetMessage");

        const { error } = await supabase.auth.updateUser({
            password: password
        });

        if (error) {
            message.textContent = error.message;
        } else {
            message.textContent = "Password updated successfully!";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);
        }
    });
}


// CHECK LOGIN BEFORE SHOWING HOMEPAGE

const userEmail = document.getElementById("userEmail");

if (userEmail) {
    const { data } = await supabase.auth.getSession();

    if (!data.session) {
        window.location.href = "login.html";
    } else {
        userEmail.textContent = data.session.user.email;
    }
}


// LOGOUT



// CUSTOMER MANAGEMENT

const customerTableBody = document.getElementById("customerTableBody");

if (customerTableBody) {
    const customerMessage = document.getElementById("customerMessage");

    // Check if user is logged in
    const { data: sessionData } = await supabase.auth.getSession();

    if (!sessionData.session) {
        window.location.href = "login.html";
    } else {

        // Get customer records from Supabase
        const { data: customers, error } = await supabase
            .from("customer")
            .select("custno, custname, address, payterm")
            .eq("is_deleted", false);

        if (error) {
            customerMessage.textContent = "Error loading customers: " + error.message;
        } else if (customers.length === 0) {
            customerMessage.textContent = "No customer records found.";
        } else {
            customerMessage.textContent = "Customer records loaded successfully.";

            customers.forEach(function (customer) {
                const row = document.createElement("tr");

                const customerNo = document.createElement("td");
                customerNo.textContent = customer.custno;

                const name = document.createElement("td");
                name.textContent = customer.custname;

                const address = document.createElement("td");
                address.textContent = customer.address;

                const payment = document.createElement("td");
                payment.textContent = customer.payterm;

                row.appendChild(customerNo);
                row.appendChild(name);
                row.appendChild(address);
                row.appendChild(payment);

                customerTableBody.appendChild(row);
            });
        }
    }
}



const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", async function () {
        await supabase.auth.signOut();
        window.location.href = "login.html";
    });
}