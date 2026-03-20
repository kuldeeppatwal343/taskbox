# Login Flow Prompts

This guide contains the exact prompts used to generate the **Login → OTP → Success** flow using the Taskbox Design System.

---

## 🚀 The Login Flow

### 1. Get Started Screen (`ScreenGetStarted`)
**Prompt:**
> "Generate a **ScreenGetStarted** with a top section containing a **Header** 'Get Started' (heroSmallBold) and a **Subtitle** 'Bringing Joy to Millions of people' (heroSmallRegular). Below that, add a centered **Image** with the URL 'https://img.freepik.com/free-vector/electronic-receipt-concept-illustration_114360-1590.jpg' (280x280). In the bottom section, add a **Primary Button** 'Get Started' (Large) that **navigates to ScreenLogin**."

---

### 2. Login Screen (`ScreenLogin`)
**Prompt:**
> "Generate a **ScreenLogin** with a top section containing a **Header** 'Enter your phone number to get started' (heroSmallMedium) and a **Subtitle** 'We will send you a 4-digit verification code' (headerRegular) with spacing of 12 between them. Set the section spacing to 20. Below that, add a **Phone Input** with legend 'Phone Number'. Then, add a **Row** containing a **Checkbox** (isSelected: true) and a **Label** with the text 'I have read and agreed with the Terms & Conditions and Privacy Policy' (bodySmallMedium) with a gap of 12. In the bottom section, add a **Primary Button** 'Continue' with white text that **navigates to ScreenOTP**."

---

### 3. ScreenOTP Verification Screen (`ScreenOTP`)
**Prompt:**
> "Generate a **ScreenOTP** with a top section [ ... ] and a 5-digit **OTP Group**. Then, add a **Row** that contains a **Label** 'Didn’t receive OTP?' and a **Text Button** 'Resend' with link color. In the bottom section, add a **Primary Button** 'Confirm' [ ... ]."

---

### 4. Success Screen (`ScreenSuccess`)
**Prompt:**
> "Generate a **ScreenSuccess** using a centered column layout. In the top section, add an **Image** of a checkmark (120x120) with center alignment. Below that, add a **Header** 'Welcome Back!' (HeroBold) and a **Subtitle** 'You have successfully logged in' (BodyRegular), both centered. In the bottom section, add a **Primary Button** 'Start Exploring' with white text."

---

## 🛠️ Advanced Prompting Tips

### Linking Screens
To link buttons to other screens, include the navigation intent in your prompt:
*   *"...that navigates to [ScreenName]"*
*   *"...with a navigate action to [ScreenName]"*

### Customizing Styles
You can override default styles by mentioning them:
*   *"...with spacing of 24 between components"*
*   *"...using background.secondary for the layout"*
*   *"...with xlTitleBold for the header"*

---

## 📋 Pre-checks for Generational Success
1.  **Sectioning**: Always distinguish between `top` and `bottom` sections.
2.  **Naming**: Use the `Screen[Name]` convention for consistency.
3.  **Casing Warning**: Ensure file names use strict PascalCase (e.g., `ScreenLogin.tsx`). Avoid casing conflicts (like `Screenlogin.tsx` vs `ScreenLogin.tsx`) as they cause resolution errors on systems like macOS and Android.
4.  **Keys**: Specify keys for inputs (e.g., "key 'phone'") if you need to track form data.
