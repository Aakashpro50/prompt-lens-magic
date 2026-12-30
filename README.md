# PromptLens

Idea se image tak. Turn a two-word idea into four detailed, ready-to-paste AI image prompts.

**Live app:** https://prompt-lens-magic.lovable.app

![PromptLens home screen](docs/promptlens-preview.png)

## What it does

Type a short idea ("rainy street", "street food", "ganesh ji"), pick the image model you will paste into, and PromptLens returns four different concepts, each with a long prompt written for that model. No login, no account, free.

- Four concepts per run, each from a different angle: close-up detail, wide establishing shot, a creative twist, and an emotional or story-driven version
- Prompts adapted per target model: GPT Image (ChatGPT), Google Gemini (Nano Banana), Midjourney (written with `--ar` / `--style` parameters), Flux
- Optional style presets: Photorealistic, Cinematic, Portrait, Product shot, Anime / illustration, Viral Instagram look
- "Surprise me" for a random idea, and Regenerate for four new angles on the same idea
- Copy one prompt or all four; recent runs are kept in the browser's localStorage
- Mobile layout with a sticky Generate button

Generation is an AI call on the server through the Lovable AI Gateway, with a built-in template engine as fallback, so the app still returns prompts if the AI call fails.

## Tech stack

React 19, TypeScript, Vite, TanStack Start (server functions), Tailwind CSS v4, shadcn/ui. Built with Lovable.

## Run locally

Needs [Bun](https://bun.sh).

```bash
bun install
bun run dev     # dev server
bun run build   # production build
```

The AI step reads `LOVABLE_API_KEY` from the environment. Without it the app falls back to the template engine, so it still works.

## License

MIT - see [LICENSE](LICENSE).

## Test the offline fallback

With Node.js 24, run `node --test tests/templates.test.mjs`. This covers all four model formats with automatic and fixed styles. It needs no API key or live AI request. When a style is fixed, Regenerate cycles through six composition directions.

For a UI check, start the dev server without a gateway key, enter **monsoon chai**, select **Cinematic** and regenerate. Check four distinct prompts, the changed framing and both copy actions.
