# 📧 Email Setup Guide for Contact Form

Your contact form is now ready to send emails to your inbox! You just need to configure EmailJS to make it work.

## 🚀 Step 1: Create EmailJS Account

1. **Go to EmailJS**: Visit [https://www.emailjs.com/](https://www.emailjs.com/)
2. **Sign up** for a free account
3. **Verify your email** address

## 📋 Step 2: Set Up Email Service

1. **Go to Email Services** in your EmailJS dashboard
2. **Click "Add New Service"**
3. **Choose Gmail** (or your preferred email provider)
4. **Connect your email** account (`mohan1708prasath@gmail.com`)
5. **Note the Service ID** (e.g., `service_abc123`)

## 📝 Step 3: Create Email Template

1. **Go to Email Templates** in your dashboard
2. **Click "Create New Template"**
3. **Set up your template** like this:

```
Subject: New Contact Form Message from {{from_name}}

Hi Mohan,

You received a new message from your website contact form:

From: {{from_name}} ({{from_email}})
Subject: {{subject}}

Message:
{{message}}

Best regards,
Your Website Contact Form
```

4. **Save the template** and note the **Template ID** (e.g., `template_xyz789`)

## 🔑 Step 4: Get Your Public Key

1. **Go to Account** → **General**
2. **Find your Public Key** (e.g., `abc123XYZ`)

## ⚙️ Step 5: Update Your Website

**Open this file:** `src/app/contact/page.tsx`

**Find these lines (around line 89-91) and replace:**

```typescript
const serviceId = 'YOUR_SERVICE_ID' // Replace with your Service ID
const templateId = 'YOUR_TEMPLATE_ID' // Replace with your Template ID  
const publicKey = 'YOUR_PUBLIC_KEY' // Replace with your Public Key
```

**Example:**
```typescript
const serviceId = 'service_abc123'
const templateId = 'template_xyz789'
const publicKey = 'abc123XYZ'
```

## ✅ Step 6: Test Your Contact Form

1. **Save the file** and **refresh your website**
2. **Fill out the contact form** with test data
3. **Submit the form**
4. **Check your email inbox** (`mohan1708prasath@gmail.com`)

## 🎉 You're Done!

Now when someone fills out your contact form:
- ✅ **They see a success message**
- ✅ **You receive an email** with their message
- ✅ **The form clears automatically**
- ✅ **Professional loading states** show the form is working

## 📧 Email You'll Receive

```
Subject: New Contact Form Message from John Doe

Hi Mohan,

You received a new message from your website contact form:

From: John Doe (john@example.com)
Subject: Job Opportunity

Message:
Hi Mohan, I saw your projects and would like to discuss a job opportunity...

Best regards,
Your Website Contact Form
```

## 🔧 Troubleshooting

**If emails aren't working:**
1. **Check your EmailJS dashboard** for delivery status
2. **Verify all IDs** are copied correctly
3. **Check spam folder** for test emails
4. **Make sure EmailJS service** is connected properly

## 💡 Free Plan Limits

EmailJS free plan includes:
- ✅ **200 emails per month**
- ✅ **All major email providers**
- ✅ **No credit card required**

Perfect for your personal portfolio website!

---

**Need help?** Check the browser console for error messages or contact EmailJS support.