# KENTSUJI - Installation & Setup Guide

## 1. Install Dependencies

```bash
npm install
```

This will install all dependencies from `package.json`:
- **Core:** Next.js 16, React 19, TypeScript
- **UI:** Radix UI primitives, class-variance-authority, clsx, tailwind-merge
- **Icons:** lucide-react
- **Backend:** @supabase/supabase-js

## 2. Environment Setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Then configure your environment variables in `.env.local`:

```env
# Get these from your Supabase project settings
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Your n8n webhook endpoint
NEXT_PUBLIC_N8N_WEBHOOK=https://your-n8n-instance.com/webhook/kentsuji
```

## 3. Database Setup

1. Create a new Supabase project at https://supabase.com
2. Go to the SQL Editor
3. Run the schema from `supabase/schema.sql`

This creates:
- `profiles` table (linked to auth.users)
- `kentsuji_generations` table
- Row Level Security policies
- Triggers for auto-updating timestamps

## 4. n8n Webhook Setup

Create a workflow in n8n that:
1. Receives webhook POST with: `original_content`, `content_type`, `user_id`
2. Processes content with your AI (OpenAI, Claude, etc.)
3. Returns JSON: `{ "transformed_content": "..." }`
4. Optionally saves to Supabase `kentsuji_generations` table

## 5. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

## Project Structure

```
kintsuji/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Brutalist design system
│   └── app/
│       ├── layout.tsx        # App layout with nav
│       ├── page.tsx          # Dashboard
│       └── create/
│           └── page.tsx      # Studio
├── components/
│   ├── ui/
│   │   └── button.tsx        # Brutalist button
│   ├── kentsuji-logo.tsx     # Logo component
│   └── data-table.tsx        # Generations table
├── lib/
│   ├── utils.ts              # cn() utility
│   └── supabase.ts           # Supabase client
└── supabase/
    └── schema.sql            # Database schema
```

## Design System Notes

**KENTSUJI Brutalist Zen Aesthetic:**
- Strict monochrome: Black (#000000) & White (#FFFFFF)
- No rounded corners (all borders sharp)
- No shadows
- High contrast borders (2px)
- Typography: Inter for headlines, Geist Mono for data
- Logo: "KENTSUJI" uppercase with wide letter spacing

All styling enforced in `app/globals.css`.

## Next Steps

1. Implement Supabase Auth (sign up/login)
2. Connect Dashboard to real user data
3. Add authentication to Studio page
4. Implement real-time status updates from n8n
5. Add copy-to-clipboard for transformed content
6. Add download/export options

## Troubleshooting

**Node modules issue?** Run `npm install` again.

**Build error?** Check that all imports use `@/` path alias.

**Supabase connection error?** Verify `.env.local` has correct credentials.

**n8n webhook not working?** Test the endpoint with curl first.
