# Page Creation Guide & Design System Rules

This document serves as the primary reference for creating new pages in the Taskbox project. It defines the JSON configuration schema, available components, and design tokens.

## 📁 Directory Structure
When creating a new page, follow this structure:
```text
src/Page/
└── Screen[PageName]/
    ├── Screen[PageName].tsx  //     import { UIRenderer } from '../../MasterConfig/UIRenderer';
     import ConfigData from './Confi.json';

     const ScreenMyPage = ({ navigation }: any) => {
         return <UIRenderer config={ConfigData} navigation={navigation} />;
     };

     export default ScreenMyPage;
    └── Confi.json            // The page configuration
```

## 🏗️ JSON Configuration Schema
The root object of `Confi.json` must follow this structure:

| Property | Type | Description | Default |
| :--- | :--- | :--- | :--- |
| `layout` | `Object` | Defines the container style | Required |
| `sections` | `Object` | Contains `top` and `bottom` sections | Required |

### Layout Properties
- `type`: "column" | "row"
- `justifyContent`: "flex-start" | "center" | "flex-end" | "space-between" | "space-around"
- `alignItems`: "flex-start" | "center" | "flex-end" | "stretch"
- `padding`: `number` (e.g., 16)
- `bgColor`: `string` (e.g., "background.global")
- `gap`: `number`

---

## 🧩 Component DSL

Every component in the `sections` (top/bottom) array must have:
- `type`: The component name (Label, InputBox, Button, CustomImage)
- `props`: Object containing component-specific properties
- `key`: (Optional) Unique identifier for form tracking
- `spacing`: (Optional) Vertical margin below the component (number or e.g., "spacing.md")
- `subtitle`: (Optional) Nested Label data

### 1. Label
Used for displaying text with predefined typography styles.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `text` | `string` | "" | The text content |
| `color` | `string` | "text.primary" | Color token |
| `textStyle` | `string` | "BodyRegular" | Typography variant (see below) |
| `position` | `string` | "left" | "left", "center", "right" |

**Typography Variants:** `HeroBold`, `HeroMedium`, `HeroRegular`, `XlTitleHeavy`, `XlTitleBold`, `BodyBold`, `BodyRegular`, `LabelRegular`, etc.

---

### 2. InputBox
Used for user input fields.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `legendText` | `string` | Required | Label shown on top/as placeholder |
| `placeHolderText`| `string` | Required | Placeholder text when focused |
| `inputBoxType` | `string` | "text" | "text" or "phoneNumber" |
| `keyboardType` | `string` | "default" | "default", "phone-pad", "email-address", etc. |
| `maxlength` | `number` | | Character limit |
| `size` | `string` | "Normal" | "Small" or "Normal" |

---

### 3. Button
Used for user actions.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | "" | Button label |
| `type` | `string` | "Primary" | "Primary", "Outlined", "Text", "Softie" |
| `size` | `string` | "Large" | "Large", "Medium", "Small" |
| `loading` | `boolean` | false | Shows loader |
| `disabled` | `boolean` | false | Disables interaction |
| `titleColor` | `string` | | Override text color |

---

### 4. OTPGroup
Used for segmented OTP input fields.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `length` | `number` | 4 | Number of OTP boxes |
| `type` | `string` | "Large" | "Large" or "Small" |
| `error` | `boolean` | false | Shows error state if true |
| `label` | `string` | | Error message text |
| `isHidden`| `boolean`| false | Masks text if true |

---

### 5. CustomImage
Used for displaying images, SVGs, and WebP.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `Image` | `string` | Required | URL or local path |
| `height` | `number` | 100 | Height in pixels |
| `width` | `number` | 100 | Width in pixels |
| `resizeMode` | `string` | "contain" | "contain", "cover", "stretch" |

---

## 🎨 Design Tokens

### Colors
Use dot notation for colors:
- `text.primary`, `text.secondary`, `text.link`, `text.success`
- `background.global`, `background.secondary`
- `button.primary.bgColor`, `button.primary.textColor`

### Spacing
Use these keys in `spacing` property or raw numbers:
- `spacing.sm`: 8
- `spacing.md`: 16
- `spacing.lg`: 24

---

## 📝 Example `Confi.json`
```json
{
  "layout": {
    "type": "column",
    "justifyContent": "space-between",
    "padding": 16,
    "bgColor": "background.global"
  },
  "sections": {
    "top": [
      {
        "type": "Label",
        "props": {
          "text": "Welcome Back!",
          "textStyle": "xlTitleBold"
        },
        "spacing": "spacing.lg"
      }
    ],
    "bottom": [
      {
        "type": "Button",
        "props": {
          "title": "Continue",
          "type": "Primary"
        }
      }
    ]
  }
}
```
