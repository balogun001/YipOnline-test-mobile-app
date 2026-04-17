# Product Upload App

A React Native mobile app built with Expo that lets users upload and manage up to 5 products, each with a name, price, and optional photo.

---

## Getting Started

```bash
npm install
npx expo start
```

---

## Approach

### Architecture

The app uses **expo-router** for file-based navigation with two tabs:

- **Products** (`index.tsx`) — lists all added products
- **Add Product** (`addProduct.tsx`) — form to upload a new product

Global state is managed with **Zustand** (`store/product-store.ts`), scoped only to product data. Transient UI state (alerts, loading) is handled locally.

---

### Key Decisions

#### 1. Component Extraction

Every repeated or self-contained UI piece was extracted into its own component:

| Component           | Purpose                                                 |
| ------------------- | ------------------------------------------------------- |
| `Button`            | Reusable button with icon, color, inactive state        |
| `AppTextInput`      | Controlled input with floating label, icon, error state |
| `UploadImagePicker` | Photo picker using `expo-image-picker`                  |
| `ProductCard`       | Single product row (photo, name, price, delete)         |
| `LimitBanner`       | Warning strip when the 5-product limit is hit           |
| `Loader`            | Full-screen modal loading overlay                       |
| `AppText`           | Consistent typography across the app                    |

#### 2. Alert Hook (`hooks/useAlert.tsx`)

Instead of `Alert.alert` (which blocks the UI thread), a custom toast-style alert was built using a **module-level ref** pattern. A single `<Alert />` is mounted once at the root layout and any screen can trigger it via `useAlert()` without Zustand or context:

```ts
const { showAlert } = useAlert();
showAlert({ title: "Product added!", alertType: "success" });
```

The alert auto-dismisses after 4.5 seconds, respects the Dynamic Island / safe area on iOS, and supports `info`, `success`, and `error` types.

#### 3. Safe Area

`SafeAreaProvider` is mounted once in `app/_layout.tsx`. Individual screens use `useSafeAreaInsets()` to apply `paddingTop: insets.top`, so nothing renders behind the Dynamic Island or status bar.

#### 4. Product Limit Enforcement

The limit of 5 products is enforced at three levels:

- **Store** — `addProduct()` returns `false` if at limit
- **UI** — fields and image picker are disabled when at limit
- **Tab bar** — Add Product icon switches to a lock when at limit

#### 5. Form Validation

`AppTextInput` is a fully controlled component (`value` prop, not `defaultValue`). Validation runs on submit and errors surface inline below the relevant field with a red border and label. Errors clear as the user types.

#### 6. Image Picker

`UploadImagePicker` handles permission requests and `expo-image-picker` internally. It exposes a simple `onPhotoChange(uri)` callback so the parent screen stays clean.

---

### Folder Structure

```
app/
  _layout.tsx          # Root layout — SafeAreaProvider, Alert, Stack
  (tabs)/
    _layout.tsx        # Tab navigator with badge + lock icon
    index.tsx          # Products list screen
    addProduct.tsx     # Add product form screen

components/
  ProductCard.tsx      # Product list item
  LimitBanner.tsx      # Limit warning banner
  common/
    buttons/Button.tsx
    inputs/AppTextInput.tsx
    inputs/UploadImagePicker.tsx
    loader/Loader.tsx
    texts/AppText.tsx
    GlobalStyles.ts    # Colors, spacing, font helpers

hooks/
  useAlert.tsx         # Toast alert hook + AlertRenderer
  use-color-scheme.ts

store/
  product-store.ts     # Zustand store (products, addProduct, removeProduct)
```

---

### Tech Stack

- **Expo SDK 54** with expo-router
- **Zustand** — product state
- **expo-image-picker** — camera roll access
- **react-native-safe-area-context** — insets for notch/Dynamic Island
- **react-native-animatable** — bounce animation on alerts
- **@expo/vector-icons (Ionicons)** — all icons
- **Nunito** — app font via expo-font

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
