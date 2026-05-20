# Context Refactor App

This React project demonstrates how to refactor prop drilling by using the React Context API and the useContext hook.

## Features

- Creates a UserContext
- Wraps the app with UserProvider
- Removes unnecessary user props from Dashboard and Sidebar
- Uses useContext inside UserProfile
- Displays user name, email, and theme preference

## How to Run

```bash
npm install
npm run dev