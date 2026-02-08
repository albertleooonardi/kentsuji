# KENTSUJI n8n Workflows

This directory contains n8n workflow JSON files that power the personalized features of KENTSUJI.

## 📁 Workflows

### 1. Daily Spark Generator (`daily-spark-generator.json`)
**Purpose:** Generates personalized daily inspiration for users based on their interests.

**Trigger:** Scheduled (runs daily at midnight)

**What it does:**
1. Fetches all users from Supabase who have interests
2. For each user, calls Gemini AI to generate personalized inspiration
3. Updates the user's `daily_spark_content` in the database

**Output Format:**
```json
{
  "title": "Catchy motivational title",
  "message": "Inspiring 2-3 sentence message",
  "icon": "✨"
}
```

---

### 2. Interest Analyzer (`interest-analyzer.json`)
**Purpose:** Analyzes user content and automatically updates their interest tags.

**Trigger:** Webhook (POST request)

**What it does:**
1. Receives content from your app
2. Uses Gemini AI to extract relevant interest tags
3. Merges new tags with existing ones (max 10 tags)
4. Updates user's `interests_tags` in database

**Request Format:**
```json
POST /webhook/kentsuji-interests
{
  "user_id": "uuid-here",
  "content": "The actual content text",
  "transformation_type": "social_post"
}
```

**Response:**
```json
{
  "success": true,
  "tags": ["AI", "tech", "productivity"],
  "message": "Interests updated successfully"
}
```

---

## 🚀 Setup Instructions

### Step 1: Import Workflows

1. Open your n8n instance
2. Click **"Workflows"** in the sidebar
3. Click **"Import from File"**
4. Upload `daily-spark-generator.json`
5. Repeat for `interest-analyzer.json`

### Step 2: Configure Credentials

Both workflows need two credentials:

#### A. Supabase Postgres Connection

1. In n8n, go to **Credentials** → **New** → **Postgres**
2. Name: `Supabase Postgres`
3. Fill in your Supabase database details:
   ```
   Host: db.XXXXX.supabase.co
   Database: postgres
   User: postgres
   Password: [your-db-password]
   Port: 5432
   SSL: Enabled
   ```
4. **Where to find these:**
   - Go to Supabase Dashboard → Settings → Database
   - Copy "Connection string" and extract the values

#### B. Google Gemini API

1. In n8n, go to **Credentials** → **New** → **Google Gemini OAuth2**
2. Name: `Google Gemini API`
3. Enter your Gemini API key (same one from `.env.local`)

### Step 3: Activate Workflows

1. Open each workflow
2. Click **"Inactive"** toggle to activate
3. **For Interest Analyzer:** Copy the webhook URL (you'll need this for your app)

### Step 4: Test Workflows

#### Test Daily Spark Generator:
1. Make sure you have a test user with `interests_tags` populated
2. Click **"Execute Workflow"** in n8n
3. Check your `profiles.daily_spark_content` in Supabase

#### Test Interest Analyzer:
1. Use the webhook URL from n8n
2. Send a POST request with curl or Postman:
   ```bash
   curl -X POST https://your-n8n.com/webhook/kentsuji-interests \
     -H "Content-Type: application/json" \
     -d '{
       "user_id": "your-user-id",
       "content": "I love building AI apps with Next.js",
       "transformation_type": "blog_post"
     }'
   ```
3. Check if `interests_tags` was updated

---

## 🔗 Integration with Your App

### Update Your `.env.local`

After activating the Interest Analyzer workflow, copy the webhook URL:

```env
NEXT_PUBLIC_N8N_WEBHOOK=https://your-n8n-instance.com/webhook/kentsuji-interests
```

### Call the Webhook After Content Transformation

In your Studio page (`/app/create`), after a successful transformation:

```typescript
// Call n8n webhook to update interests
await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK!, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    user_id: user.id,
    content: originalContent,
    transformation_type: selectedTransformation
  })
})
```

---

## 🐛 Troubleshooting

### Daily Spark not generating?
- Check if users have `interests_tags` populated
- Verify Postgres connection in n8n
- Check n8n execution logs for errors
- Ensure Gemini API key is valid

### Interest Analyzer webhook failing?
- Verify webhook URL is correct
- Check if request body has all required fields
- Look at n8n execution logs
- Test Gemini API credentials

### Tags not updating?
- Check Postgres permissions
- Verify user_id exists in profiles table
- Look at the merge logic in "Merge Tags" node

---

## 📊 Monitoring

- **n8n Dashboard:** Check execution history for each workflow
- **Supabase Logs:** Monitor database updates
- **Your App Logs:** Track when webhooks are called

---

## 🎯 Future Enhancements

1. **Error notifications:** Send alerts when workflows fail
2. **Analytics:** Track tag popularity and spark engagement
3. **Custom schedules:** Let users choose when they receive daily sparks
4. **A/B testing:** Test different spark message styles

---

Need help? Check the n8n execution logs or reach out!
