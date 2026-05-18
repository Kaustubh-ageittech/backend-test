# Design System Specification: Backend Assessment Platform

A premium, modern SaaS-style design system crafted for the Backend Test Mock application. It features a sophisticated color scheme, elegant typography, polished borders, and responsive, interactive components.

## 🎨 Color Palette

We utilize a modern, high-contrast Slate & Indigo theme that is extremely pleasing to the eye and meets WCAG AA accessibility standards.

| Token | Hex Code | Usage |
| :--- | :--- | :--- |
| **Brand Primary (Start)** | `#6366F1` (Indigo 500) | Hero buttons, selected states, gradient start |
| **Brand Primary (End)** | `#4F46E5` (Indigo 600) | Active buttons, primary focus, gradient end |
| **Brand Secondary** | `#8B5CF6` (Purple 500) | Accent badges, marked for review state |
| **Background (Light)** | `#F8FAFC` (Slate 50) | Main application background |
| **Surface (Card)** | `#FFFFFF` | Form containers, question cards, palette panels |
| **Border / Divider** | `#E2E8F0` (Slate 200) | Subtle borders, separation lines |
| **Text Primary** | `#0F172A` (Slate 900) | Main headings, question text, labels |
| **Text Secondary** | `#475569` (Slate 600) | Explanatory text, helper labels, subtext |
| **Success** | `#10B981` (Emerald 500) | Passed status, completed answers in palette |
| **Warning** | `#F59E0B` (Amber 500) | Timer low warning, marked for review badge |
| **Error / Alert** | `#EF4444` (Rose 500) | Validation errors, failed status |

## ✍️ Typography

- **Headings & Titles**: `Outfit`, sans-serif (Premium, rounded, professional look)
- **Body & Controls**: `Inter`, sans-serif (Highly readable, neutral, clean layout)

## 📐 Shape & Spacing

- **Large Radius**: `16px` — Card containers, main dashboard panels.
- **Medium Radius**: `12px` — Inputs, textareas, main CTA buttons, legends.
- **Small Radius**: `8px` — Status badges, palette grids, tags.
- **Border**: `1px solid rgba(226, 232, 240, 0.8)` for an elegant, light-border feel.
- **Shadow**: `0 10px 15px -3px rgba(15, 23, 42, 0.04), 0 4px 6px -4px rgba(15, 23, 42, 0.04)` for depth.

## ✨ Micro-Animations

- **Hover States**: Button scale transition `transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)`.
- **Transitions**: Smooth theme background color changes `all 0.2s ease-in-out`.
- **Timer Warning**: Soft pulse animation to draw attention without being obtrusive.
