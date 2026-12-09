# Frontend architecture
- Keep the redesigned homepage in `src/components/four` and compose it in `src/pages/Index.tsx`; this isolates the public presentation from existing authentication and admin flows.
- Use a shared fictitious manuscript for all homepage demonstrations; illustrative results must not imply live editor or journal validation.

- Keep interactive homepage examples in the shared `four/Demos.tsx` editor shell, using Embla for swipe, arrow and keyboard navigation; this keeps demonstrations visually consistent and separate from the real editor.
