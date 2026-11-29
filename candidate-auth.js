
// BHARAT JOBS - CANDIDATE AUTHENTICATION

const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const signupTab = document.getElementById("showSignup");
const loginTab = document.getElementById("showLogin");
const authHeading = document.getElementById("authHeading");
const authMessage = document.getElementById("authMessage");
const dashboard = document.getElementById("candidateDashboard");

function showMessage(message) {
  authMessage.textContent = message;
  authMessage.style.display = "block";
}

function hideMessage() {
  authMessage.style.display = "none";
}

function showSignup() {
  hideMessage();
  signupForm.classList.remove("auth-hidden");
  loginForm.classList.add("auth-hidden");
  dashboard.classList.add("auth-hidden");
  authHeading.textContent = "Create Candidate Account";
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
}

function showLogin() {
  hideMessage();
  loginForm.classList.remove("auth-hidden");
  signupForm.classList.add("auth-hidden");
  dashboard.classList.add("auth-hidden");
  authHeading.textContent = "Candidate Login";
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
}

function showDashboard(user) {
  signupForm.classList.add("auth-hidden");
  loginForm.classList.add("auth-hidden");
  signupTab.classList.add("auth-hidden");
  loginTab.classList.add("auth-hidden");
  dashboard.classList.remove("auth-hidden");

  const name = user.user_metadata?.full_name || user.email;
  document.getElementById("candidateWelcome").textContent =
    "Welcome, " + name + "!";
  authHeading.textContent = "Candidate Dashboard";
  hideMessage();
}

signupTab.addEventListener("click", showSignup);
loginTab.addEventListener("click", showLogin);

// Candidate Registration
signupForm.addEventListener("submit", async function(e) {
  e.preventDefault();
  hideMessage();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const phone = document.getElementById("signupPhone").value.trim();
  const password = document.getElementById("signupPassword").value;

  if (!fullName || !email || !phone || password.length < 8) {
    showMessage("Please enter all details. Password must be at least 8 characters.");
    return;
  }

  const submitButton = signupForm.querySelector("button[type=submit]");
  submitButton.disabled = true;
  submitButton.textContent = "Creating account...";

  try {
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone: phone
        }
      }
    });

    if (error) throw error;

    if (data.session && data.user) {
      const { error: profileError } = await supabaseClient
        .from("candidate_profiles")
        .upsert({
          id: data.user.id,
          full_name: fullName,
          phone: phone
        });

      if (profileError) throw profileError;

      showDashboard(data.user);
    } else {
      showMessage(
        "Registration successful! Please check your email and verify your account. Then login to Bharat Jobs."
      );
      signupForm.reset();
    }

  } catch (error) {
    showMessage("Registration error: " + error.message);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Create Account";
  }
});

// Candidate Login
loginForm.addEventListener("submit", async function(e) {
  e.preventDefault();
  hideMessage();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const submitButton = loginForm.querySelector("button[type=submit]");
  submitButton.disabled = true;
  submitButton.textContent = "Logging in...";

  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    const user = data.user;
    const { error: profileError } = await supabaseClient
      .from("candidate_profiles")
      .upsert({
        id: user.id,
        full_name: user.user_metadata?.full_name || "",
        phone: user.user_metadata?.phone || ""
      });

    if (profileError) throw profileError;

    showDashboard(user);

  } catch (error) {
    showMessage("Login error: " + error.message);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Login to Bharat Jobs";
  }
});

// Candidate Logout
document.getElementById("logoutButton").addEventListener("click", async function() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    showMessage("Logout error: " + error.message);
    return;
  }

  signupTab.classList.remove("auth-hidden");
  loginTab.classList.remove("auth-hidden");
  showLogin();
  showMessage("You have successfully logged out.");
});

// Restore existing login session
async function checkCandidateSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    showMessage(error.message);
    return;
  }

  if (data.session) {
    showDashboard(data.session.user);
  }
}

checkCandidateSession();
