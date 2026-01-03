# Google Meet Automation

🚀 **Automate your Google Meet meetings** by automatically joining and securing your microphone and camera before entering.

---

## **Description**

This project automates the process of joining Google Meet meetings. It ensures your microphone and camera are turned off before you join the meeting, providing privacy and saving time. The script also monitors the meeting state to handle rejoining or leaving events automatically.

---

## **Features**

- Automatically joins Google Meet meetings.
- Turns off microphone and camera before joining.
- Detects if the meeting is live or left and resets automation.
- Works fully in the browser as a content script (via Tampermonkey/Greasemonkey).
- Manual control is still allowed after automation completes.

---

## **Demo / Screenshots**
![alt text](<Screenshot 2026-01-03 202250-1.png>)
![alt text](image.png)

---

## **Installation / Setup**

1. Install a userscript manager:
   - [Tampermonkey for Chrome](https://www.tampermonkey.net/)
   - [Greasemonkey for Firefox](https://www.greasespot.net/)
2. Create a new script in your userscript manager.
3. Paste the `content.js` code (provided in this repository).
4. Save the script and make sure it is **enabled**.
5. Open your Google Meet link (e.g., `https://meet.google.com/abc-defg-hij`).
6. Automation will start automatically.

---

## **Usage**

- When you open a Google Meet link:
  1. The script secures your microphone and camera before joining.
  2. It clicks the **Join now** or **Ask to join** button.
  3. Ensures devices remain off after joining.
- If you leave and rejoin, the automation repeats automatically.

---

## **How It Works**

- Uses a **MutationObserver** to monitor DOM changes.
- Detects the **Join** button and clicks it automatically.
- Checks microphone and camera buttons using `aria-label` attributes and clicks to turn them off if needed.
- Resets automation if you leave the meeting.
- Automation runs only when a meeting is active and stops after securing devices.

---

## **Limitations**

- Currently works **only with Google Meet**.
- Requires JavaScript enabled in the browser.
- Mic and camera may briefly turn on for a split second before being turned off due to loading delays.
- Cannot prevent some system-level permission popups.

---

## **Future Improvements**

- Extend support for other platforms like Zoom, Microsoft Teams, or Webex.
- Add configuration options for auto-join times and device preferences.
- Handle multiple meetings simultaneously.

---

## **Credits / Author**

Created by **Praveenraja**

---

