## Packages
framer-motion | Smooth animations for page transitions and list items
react-hook-form | Form state management
@hookform/resolvers | Zod integration for form validation

## Notes
Authentication uses JWT stored in localStorage (key: "token").
All API requests require "Authorization: Bearer <token>" header.
Tailwind Config - extend fontFamily:
fontFamily: {
  display: ["var(--font-display)"],
  body: ["var(--font-body)"],
}
