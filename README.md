# Welcome to your Expo app 👋
# Shopping List App
<img src="https://socialify.git.ci/ntombizodwantlahla53-code/React-Native-Shopping-List-App/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="React-Native-Shopping-List-App" width="640" height="320" />

## About the Project
Shopping List is a mobile application developed using React Native, Expo and TypeScript. The application allows users to manage their shopping items by adding, editing, deleting and marking items as purchased.

Redux Toolkit is used to manage the application state, while AsyncStorage is used to save shopping items so that they remain available when the application is reopened.

## Features
- Add shopping items.
- Enter the quantity of each item.
- Edit item names and quantities.
- Delete shopping items.
- Mark items as purchased.
- Display all shopping items.
- Validate item names and quantities.
- Display error messages when users enter invalid information.
- Save shopping items using AsyncStorage.
- Load previously saved items when the application is reopened.

## Technologies Used
- React Native
- Expo
- TypeScript
- Redux Toolkit
- React Redux
- AsyncStorage
- Expo Router

## Requirements
Before running the project, install the following:

1. **Node.js** – Used to run JavaScript and manage project dependencies. Download it from https://nodejs.org/
2. **Visual Studio Code** – Used to open and edit the project. Download it from https://code.visualstudio.com/
3. **Git** – Used to clone the project from GitHub. Download it from https://git-scm.com/
4. **Expo Go** – Used to run the application on a mobile device. Install it from the Google Play Store or Apple App Store.

You will also need an internet connection when installing the project dependencies.

## Getting Started
Follow these steps to download and run the project.

### 1. Clone the Repository
Open your terminal and run:

```bash
git clone https://github.com/ntombizodwantlahla53-code/React-Native-Shopping-List-App.git
```
### 2. Open the Project Folder
```bash
cd native-shopping-list
```

### 3. Install Project Dependencies
Run:

```bash
npm install
```

This installs the dependencies listed in the project's package.json file.

### 4. Install Redux Packages
```bash
npm install @reduxjs/toolkit react-redux
```
These packages are used to manage application state with Redux.

### 5. Install AsyncStorage
```bash
npx expo install @react-native-async-storage/async-storage
```

AsyncStorage is used to save shopping items locally on the device.

### 6. Start the Application
Run:

```bash
npx expo start
```
A QR code will appear in the terminal. Scan it using Expo Go to open the application on your mobile device.
You can also run the application in an emulator if one is configured.

## How to Use the Application
1. Open the Shopping List application.
2. Enter the name of the shopping item.
3. Enter the quantity.
4. Press the Add Item button.
5. Use the Edit button to change an item's name or quantity.
6. Use the Delete button to remove an item.
7. Use the checkbox to mark an item as purchased.
8. Your shopping items are saved locally and loaded again when you reopen the application.

## Input Validation
The application checks the information entered by the user.

- The item name cannot be empty.
- The quantity cannot be empty.
- The quantity must contain a valid positive whole number.
- Error messages are displayed when invalid information is entered.

## Project Structure
- **app:** Contains the Expo Router layout and entry screen.
- **Redux:** Contains the Redux store.
- **features:** Contains the shopping list slice and Redux actions.
- **screens:** Contains the application screens.
- **components:** Contains the shopping item component.

## Data Storage
The application uses AsyncStorage to save shopping items locally on the device. This allows the user to access previously saved shopping items when opening the application again.
Redux Toolkit manages the shopping list state while the application is running.