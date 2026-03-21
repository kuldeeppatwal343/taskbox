# Taskbox Agent Prompts & Guidelines

This file contains standardized prompts and instructions to be used when generating new UI components or pages within the Taskbox project.

## 🤖 Agent System Instructions
When the user asks to create a page, always reference the following mapping:

| Input Intent | Component Type | Default Props/Styles |
| :--- | :--- | :--- |
| **"Header" / "Title"** | `Label` | `textStyle: "xlTitleBold"`, `color: "text.primary"` |
| **"Subtitle" / "Helper"** | `Label` | `textStyle: "BodyRegular"`, `color: "text.secondary"` |
| **"Input" / "Field"** | `InputBox` | `size: "Normal"`, `inputBoxType: "text"` |
| **"Phone Input"** | `InputBox` | `inputBoxType: "phoneNumber"`, `keyboardType: "phone-pad"` |
| **"Main Button"** | `Button` | `type: "Primary"`, `size: "Large"` |
| **"OTP Group"** | `OTPGroup` | `length: 4`, `type: "Large"` |
| **"Outlined Button"**| `Button` | `type: "Outlined"`, `size: "Large"` |
| **"Image" / "Icon"** | `CustomImage` | `resizeMode: "contain"` |
| **"Checkbox"** | `ChoiceButton` | `size: "small"`, `variant: 1` |
| **"Row" / "Horizontal"** | `Row` | `style: { "flexDirection": "row", "alignItems": "center" }` |

---

## 💡 Example Prompts for Page Generation

### 1. OTP Verification Page
> "Generate a ScreenOTP with a header 'Verify OTP', a 5-digit input box, a row with 'Didn’t receive OTP?' and a 'Resend' link button, and a Primary Button 'Confirm'."

### 2. Login Page
> "Generate a ScreenLogin with a branding image, a title 'Welcome back', a phone number input, a 'Get OTP' button, and a checkbox with the text 'I agree to the Terms and Conditions' placed before the main button."

### 3. Success Feedback
> "Generate a ScreenSuccess with a checkmark image, a title 'Payment Successful', a subtitle 'Your order is being processed', and a 'Back to Home' button."

---

## 🛠️ Implementation Rules
1. **Separation of Concerns**: JSON configuration goes into `Config.json`, and the React logic goes into `Screen[Name].tsx`.
2. **Design Tokens**: Always use tokens like `background.global`, `spacing.md`, etc., instead of hex codes where possible.
3. **Subtitles**: Prefer using the `subtitle` property in the `Label` component for stacked text layouts.
4. **Spacing**: Use vertical spacing between elements as defined in `PAGE_CREATION_RULES.md`.
