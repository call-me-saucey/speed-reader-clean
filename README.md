# Speed Reader App (Beginner Setup Guide)

This guide shows **anyone** how to run this speed-reader app on their computer — even if you’ve **never coded before**.

You do **not** need to know programming to follow this.

---

## What This App Does

- Shows one word at a time on a black screen
- The **center letter is red**
- You can:
  - Paste text
  - Upload a `.txt` file
  - Control reading speed (words per minute)
  - Search for a phrase and jump to it
  - Start / pause / restart reading

---

## What You Need (One-Time Setup)

### 1. A Computer

- Windows, macOS, or Linux
- Internet connection

---

### 2. Install Node.js (Required)

This app runs using **Node.js**, which lets your computer run web apps locally.

1. Go to:  
   👉 https://nodejs.org/en/download

2. Download **LTS (Long Term Support)**

   - Just go click on your OS and go with the defaults and you'll be fine
   - Scroll down to the 'get a prebuilt Node.js for \_\_\_' section, and select stuff from there

3. Install it:

   - Windows / Mac: keep clicking **Next**
   - Accept all defaults

4. **Restart your computer** after installing (important)

---

### 3. Download This App from GitHub

1. Go to the GitHub page for this project
2. Click the green **Code** button
3. Click **Download ZIP**
4. Once downloaded:
   - Right-click the ZIP file
   - Choose **Extract All**
   - Pick a location you can find (Desktop is fine)

You should now have a **normal folder** (not a zip file).

---

## How to Run the App

### 1. Open a Command Window

#### On Windows:

1. Open the extracted folder
2. Hold **Shift**
3. Right-click inside the folder
4. Click **Open PowerShell window here**  
   (or **Open Terminal here**)

#### On Mac:

1. Right-click the folder
2. Click **New Terminal at Folder**

You should see a window with text and a blinking cursor.

---

### 2. Install App Dependencies (One Time)

In the command window, type this **exactly** and press **Enter**:

```
npm install
```

- This may take **30–90 seconds**
- Lots of text will scroll — **this is normal**
- **Do not close** the window

When it finishes, you’ll see the cursor again.

---

### 3. Start the App

In the same window, type:

```
npm run dev
```

Press **Enter**.

You should see something like:

```
Local: http://localhost:5173
```

---

### 4. Open the App in Your Browser

1. Open **Chrome, Edge, or Firefox**
2. Copy and paste this into the address bar:

```
http://localhost:5173
```

3. Press **Enter**

🎉 **The app is now running**

---

## How to Use the App

### Load Text

- Click **Paste / Edit** → paste text → **Load Text**
- OR click **Upload .txt** to load a text file

---

### Controls

- **Start / Pause** – play or stop reading
- **Restart** – start from the beginning
- **WPM** – control speed (bottom right)
- **Font Size** – adjust text size

---

### Search

1. Type a phrase in the **search bar**
2. Reading pauses and jumps to that phrase

**Example:**

- Text: `the cat in the hat`
- Search: `in the`
- Reading resumes from **“in”**

---

## How to Stop the App

1. Go back to the command window
2. Press **Ctrl + C**
3. Close the window

---

## Common Problems

### “npm is not recognized”

➡ Node.js was not installed correctly  
**Fix:** reinstall Node.js and restart your computer

---

### Page won’t load

➡ Make sure `npm run dev` is still running  
➡ Use `http://localhost:5173` exactly

---

### Black screen saying “Load text to start”

➡ You need to paste or upload text first

---

## You’re Done 🎉

That’s it.  
No accounts, no sign-ups, no data stored anywhere.

If you close the app, just repeat:

```
npm run dev
```

to start it again.
