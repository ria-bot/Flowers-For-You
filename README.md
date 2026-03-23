# 🌸 Pixel Flower Quest - A Magical Flower Gifting Experience

![Pixel Flower Quest Banner](https://via.placeholder.com/800x200/ffeef8/c97bff?text=Pixel+Flower+Quest)

## 📋 Table of Contents
- [Overview](#overview)
- [Project Aim](#project-aim)
- [Features](#features)
- [How It Works](#how-it-works)
- [Technologies Used](#technologies-used)
- [Installation Guide](#installation-guide)
- [File Structure](#file-structure)
- [How to Add Images](#how-to-add-images)
- [Customization Guide](#customization-guide)
- [User Guide](#user-guide)
- [Troubleshooting](#troubleshooting)
- [Future Enhancements](#future-enhancements)
- [Credits](#credits)

---

## 🎯 Overview

**Pixel Flower Quest** is an interactive web application that allows users to select and gift virtual flowers to their loved ones (or themselves!). The app features a charming pixel-art aesthetic with soft pink and purple color schemes, creating a nostalgic gaming experience reminiscent of classic 8-bit games.

Users can choose from five different flowers, each with its own unique meaning and symbolism, then personalize the gift with a recipient name and occasion. The app generates a beautiful gift certificate complete with a personalized message and celebratory confetti animation.

---

## 💡 Project Aim

This project was created with several goals in mind:

1. **Simple & Accessible**: Provide an easy-to-use interface for people of all ages to express feelings through virtual flower gifting
2. **Visual Appeal**: Combine nostalgic pixel-art aesthetics with modern web design principles
3. **Learning Tool**: Serve as a practical example of HTML, CSS, and JavaScript working together in a cohesive web application
4. **Customizable Framework**: Offer a foundation that users can easily modify and expand with their own images and content
5. **Emotional Connection**: Create a meaningful experience where users can celebrate occasions and relationships through symbolic gestures

---

## ✨ Features

### Core Features
- **5 Unique Flowers**: Each flower has its own name, meaning, and color symbolism
- **Interactive Selection**: Click on flower cards to select your gift
- **Personalized Gifting**: Add recipient name and choose from 7 occasions
- **Beautiful Gift Certificate**: Generates a customized gift card with all details
- **Celebratory Confetti**: Pixel-style confetti animation when gifting
- **Reset Functionality**: Easily create new gifts without refreshing the page

### Design Features
- **Pixel-Art Aesthetic**: Retro gaming inspired design with pixelated borders and shadows
- **Soft Pink & Purple Palette**: Light, gentle colors that create a calming atmosphere
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Animated Interactions**: Smooth hover effects, button presses, and fade animations
- **Keyboard Shortcut**: Press 'R' key to reset the gift creation process

---

## 🎮 How It Works

### Step-by-Step Process

1. **Select a Flower**
   - Browse through the 5 flower cards
   - Each card displays the flower name, meaning, and color
   - Click on any flower to select it (the card will highlight)

2. **Personalize Your Gift**
   - Enter the recipient's name in the text field
   - Choose an occasion from the dropdown menu
   - Options include Birthday, Anniversary, Just Because, and more

3. **Send Your Gift**
   - Click the "GIFT FLOWER" button
   - The app validates your selections (ensures all fields are filled)
   - A beautiful gift certificate appears with your personalized message
   - Pixel confetti rains down to celebrate!

4. **Create Another Gift**
   - Click the "NEW QUEST" button on the gift certificate
   - Or press the 'R' key on your keyboard
   - All selections reset, ready for your next gift!

### Validation Logic
- **Flower Selection**: Must select one of the 5 flowers
- **Recipient Name**: Cannot be empty
- **Occasion**: Must select from the dropdown (can't be default option)

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and content of the web pages |
| **CSS3** | Styling, animations, and responsive design |
| **JavaScript (ES6)** | Interactivity, DOM manipulation, and logic |
| **Google Fonts** | 'Press Start 2P' pixel-style typography |
| **Flexbox/Grid** | Responsive layout management |

---

## 📦 Installation Guide

### Option 1: Direct Download

1. Create a new folder on your computer called `pixel-flower-quest`
2. Create three files inside the folder:
   - `index.html`
   - `style.css`
   - `script.js`
3. Copy the respective code from this documentation into each file
4. (Optional) Create an `images` folder for flower pictures
5. Open `index.html` in any modern web browser

### Option 2: Using Git

```bash
# Clone the repository
git clone https://github.com/yourusername/pixel-flower-quest.git

# Navigate to the project folder
cd pixel-flower-quest

# Open in browser
open index.html