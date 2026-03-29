@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');

@theme {
  --font-headline: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;

  --color-surface: #f7f9fb;
  --color-surface-container: #eaeff2;
  --color-surface-container-low: #f0f4f7;
  --color-surface-container-lowest: #ffffff;
  --color-on-surface: #2c3437;
  --color-secondary: #53616a;
  --color-primary: #0062a5;
  --color-primary-container: #2498f5;
  --color-tertiary-container: #e7f4e8;
  --color-on-tertiary-container: #515d54;
  --color-outline-variant: #acb3b7;
}

@layer base {
  body {
    @apply bg-surface text-on-surface font-sans antialiased;
  }
}

.glass {
  @apply bg-white/80 backdrop-blur-xl;
}

.ambient-shadow {
  box-shadow: 0 12px 40px rgba(44, 52, 55, 0.05);
}
