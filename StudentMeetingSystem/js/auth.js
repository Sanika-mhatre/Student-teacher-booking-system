document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const forgotForm = document.getElementById("forgotForm");
  const forgotLink = document.getElementById("forgotPassword");

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearMsg("loginMsg");

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!email || !password) {
        showMsg("loginMsg", "Please enter email and password.");
        return;
      }

      try {
        const result = await auth.signInWithEmailAndPassword(email, password);
        const loggedEmail = result.user.email.toLowerCase();
        showMsg("loginMsg", "Login successful!", "success");
        setTimeout(() => {
          if (loggedEmail === ADMIN_EMAIL.toLowerCase()) {
            window.location.href = "admin.html";
          } else {
            window.location.href = "dashboard.html";
          }
        }, 700);
      } catch (error) {
        showMsg("loginMsg", error.message);
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearMsg("registerMsg");

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!name || !email || !password) {
        showMsg("registerMsg", "Please fill all fields.");
        return;
      }
      if (password.length < 6) {
        showMsg("registerMsg", "Password must be at least 6 characters.");
        return;
      }

      try {
        const result = await auth.createUserWithEmailAndPassword(email, password);
        await result.user.updateProfile({ displayName: name });
        showMsg("registerMsg", "Account created successfully! Please login.", "success");
        setTimeout(() => window.location.href = "login.html", 1000);
      } catch (error) {
        showMsg("registerMsg", error.message);
      }
    });
  }

  if (forgotForm) {
    forgotForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      if (!email) {
        showMsg("forgotMsg", "Please enter your registered email.");
        return;
      }
      try {
        await auth.sendPasswordResetEmail(email);
        showMsg("forgotMsg", "Password reset link sent to your email.", "success");
      } catch (error) {
        showMsg("forgotMsg", error.message);
      }
    });
  }

  if (forgotLink) {
    forgotLink.addEventListener("click", () => {
      window.location.href = "forgot-password.html";
    });
  }
});
