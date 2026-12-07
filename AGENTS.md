# Agent instructions

## Quality gate (required before every commit and push)

Never commit or push until the quality gate passes. No exceptions, including small or "obvious" changes.

1. Run `npm run verify`. It runs lint (zero warnings allowed), the TypeScript check and a full production build.
2. Fix every error and every warning. Do not silence a check, skip a rule, or disable a step to get a pass.
3. Audit your own diff (`git diff`) before committing: look for bugs, unhandled error paths, leaked secrets, and files that should not be committed (`.env*`, local config).
4. Only then commit, and push after that. If anything fails, fix it and run the whole gate again from step 1.
5. After a push to `main`, check that the Vercel deployment finishes successfully.

Push to `main` deploys to production. Ask the user before pushing if they have not already told you to.

## Notes

- Never commit secrets or `.env*` files. Environment variables live in Vercel.
- Contact and tour forms send email with Resend and are protected by reCAPTCHA. Keep both working when changing them.
