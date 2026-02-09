# KENTSUJI Content Transformer Webhook Setup

## Overview

This n8n workflow receives content transformation requests from the Next.js frontend and returns AI-transformed content in 3 formats: **Thread**, **Script**, or **Summary**.

## Workflow Features

✅ **Webhook endpoint** at `/kentsuji-transform`  
✅ **Type-specific prompts** for thread, script, and summary  
✅ **Gemini AI integration** for transformation  
✅ **Database persistence** (saves to `kentsuji_generations`)  
✅ **Auto-updates stats** via trigger (total_words_processed, total_content_generated)  
✅ **JSON response** with transformed content

## Setup Instructions

### 1. Import Workflow to n8n

1. Open your n8n instance
2. Click **"Workflows"** → **"Add New Workflow"**
3. Click the **"⋮"** menu → **"Import from File"**
4. Select `content-transformer.json`
5. Click **"Save"**

### 2. Configure Credentials

The workflow needs:

- **Google Gemini API** (already configured with ID "2")
- **Supabase Postgres** (already configured with ID "1")

If credentials don't match, update them in these nodes:
- **Transform with Gemini** → Credentials tab
- **Save to Database** → Credentials tab

### 3. Activate Webhook

1. Click **"Webhook Trigger"** node
2. Copy the **Production URL**
   - Example: `https://your-n8n.app.n8n.cloud/webhook/kentsuji-transform`
3. Toggle workflow to **"Active"** (top right)

### 4. Update Next.js Environment Variable

In `/Users/leonardi/Documents/Project/kintsuji/.env.local`:

```bash
NEXT_PUBLIC_N8N_WEBHOOK=https://your-n8n.app.n8n.cloud/webhook/kentsuji-transform
```

Replace with your actual webhook URL from step 3.

### 5. Restart Next.js Dev Server

```bash
cd /Users/leonardi/Documents/Project/kintsuji
npm run dev
```

## Testing the Workflow

### Test in n8n (Manual)

1. Click **"Execute Workflow"** in n8n
2. Click **"Webhook Trigger"** → **"Listen for Test Event"**
3. Send test request:

```bash
curl -X POST https://YOUR_WEBHOOK_URL \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "866e871d-a3fb-4676-affc-c4af2b07b8db",
    "original_content": "I just learned about kintsuji, the Japanese art of repairing broken pottery with gold. It teaches us that our cracks and imperfections make us more beautiful.",
    "content_type": "thread"
  }'
```

Expected response:
```json
{
  "success": true,
  "transformed_content": "1/ 🌟 Just discovered Kintsugi...",
  "content_type": "thread",
  "generation_id": "uuid-here"
}
```

### Test from Next.js Frontend

1. Navigate to `http://localhost:3000/app/create`
2. Select content type: **Thread**
3. Paste sample content
4. Click **"Transform"**
5. Wait 3-5 seconds
6. Transformed content appears in output panel

## Workflow Nodes Explained

| Node | Purpose |
|------|---------|
| **Webhook Trigger** | Receives POST requests with `user_id`, `original_content`, `content_type` |
| **Prepare Transformation Prompt** | Builds type-specific prompts (thread/script/summary) |
| **Transform with Gemini** | Calls Gemini API with the prompt |
| **Format Response Data** | Structures the response data |
| **Save to Database** | Inserts into `kentsuji_generations` table with status='completed' |
| **Respond to Webhook** | Returns JSON response to frontend |

## Content Type Prompts

### Thread
- Creates 5-10 numbered tweets
- Hook → Body → Conclusion
- Under 280 chars per tweet
- Strategic emoji use

### Script
- Video script format
- [HOOK] → [INTRO] → [MAIN] → [CTA] → [OUTRO]
- Conversational tone
- Visual cues included
- 60-90 seconds target

### Summary
- Executive summary format
- Key Insights (bullets)
- Core Message (2-3 sentences)
- Action Items (bullets)

## Troubleshooting

### Webhook not receiving requests
- Check workflow is **Active**
- Verify webhook URL matches `.env.local`
- Check n8n firewall settings

### Gemini API errors
- Verify API key in Gemini credentials
- Check API quota
- Review prompt token limits (~8000 tokens max)

### Database errors
- Verify Postgres credentials
- Check RLS policies on `kentsuji_generations` table
- Escape single quotes in content (handled automatically)

### Frontend shows "Processing..."
- Open browser DevTools → Network tab
- Check webhook request status
- Review n8n execution logs

## Next Steps

After setup:
- Test all 3 content types (thread, script, summary)
- Verify database records in Supabase
- Check dashboard stats update automatically
- Monitor n8n execution history for errors
