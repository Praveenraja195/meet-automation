console.log("🚀 Meet Automation Loaded (Ultimate Privacy Version)");

let meetingJoined = false;
let securedBeforeJoin = false;
let securedAfterJoin = false;

/* ---------------------------------
   TURN OFF MIC & CAMERA
---------------------------------- */
function secureDevices() {
  const buttons = document.querySelectorAll("button");

  buttons.forEach(btn => {
    const label = btn.getAttribute("aria-label");
    if (!label) return;

    const text = label.toLowerCase();

    if (text.includes("turn off microphone")) {
      console.log("🔇 Microphone ON → turning OFF");
      btn.click();
    }

    if (text.includes("turn off camera")) {
      console.log("🔇 Camera ON → turning OFF");
      btn.click();
    }
  });
}

/* ---------------------------------
   JOIN MEETING
---------------------------------- */
function tryJoinMeeting() {
  const buttons = document.querySelectorAll("button");

  for (let btn of buttons) {
    const text = btn.innerText.trim();
    if (text === "Join now" || text === "Ask to join") {
      console.log("🚪 Joining meeting");
      btn.click();
      meetingJoined = true;
      return true;
    }
  }
  return false;
}

/* ---------------------------------
   MEETING STATE DETECTION
---------------------------------- */
function isMeetingLive() {
  return document.querySelector('[aria-label^="Call duration"], [data-meeting-title]');
}

function isPreJoinScreen() {
  return [...document.querySelectorAll("button")]
    .some(b => ["Join now", "Ask to join"].includes(b.innerText.trim()));
}

/* ---------------------------------
   PRE-JOIN DEVICE SECURING LOOP
   (Ultra fast, before join)
---------------------------------- */
const preJoinObserver = new MutationObserver(() => {
  if (!securedBeforeJoin) {
    secureDevices();
    securedBeforeJoin = true;
    console.log("🔒 Devices secured before join (ultimate privacy)");
  }
});

preJoinObserver.observe(document.body, { childList: true, subtree: true });

/* ---------------------------------
   MAIN OBSERVER
---------------------------------- */
const observer = new MutationObserver(() => {

  // 🔁 RESET if meeting was left
  if (meetingJoined && !isMeetingLive() && isPreJoinScreen()) {
    console.log("🔄 Meeting left → resetting automation state");
    meetingJoined = false;
    securedAfterJoin = false;
    securedBeforeJoin = false;
  }

  // PRE-JOIN
  if (!meetingJoined) {
    tryJoinMeeting();
    return;
  }

  // POST-JOIN (ONE TIME)
  if (meetingJoined && !securedAfterJoin && isMeetingLive()) {
    console.log("🔒 Meeting live → securing devices FINAL time");
    secureDevices();
    securedAfterJoin = true;
    console.log("✅ Automation complete — waiting for leave/rejoin");
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
