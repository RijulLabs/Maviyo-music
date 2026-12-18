# Maviyo Music — Brevo email setup

Maviyo uses Supabase Auth for passwordless email sign-in. Brevo should be connected as Supabase's **custom SMTP provider**. Do not put SMTP credentials in `app.js`, `supabase-config.js`, GitHub, or browser code.

## 1. Prepare Brevo

1. Sign in to Brevo.
2. Open **Settings → Senders, Domains & Dedicated IPs → Domains**.
3. Add a domain you own and complete the DNS authentication steps Brevo displays (SPF/DKIM; add DMARC where recommended).
4. Create or verify a sender address on that authenticated domain, such as `no-reply@your-domain.example`.
5. Open **Settings → SMTP & API → SMTP** and generate an **SMTP key**. Copy it to a password manager. An SMTP key is not the same as a Brevo API key.

A domain you control is needed for reliable branded sending. Do not use an address you do not own or have permission to send from.

## 2. Connect Brevo to Supabase

Open the Maviyo Supabase project, then go to **Authentication → Emails → SMTP Settings** (the exact menu wording may vary).

Enable custom SMTP and enter:

| Setting | Value |
| --- | --- |
| Sender email | Your verified Brevo sender address |
| Sender name | Maviyo Music |
| SMTP host | `smtp-relay.brevo.com` |
| Port | `587` |
| Username | The SMTP login shown in Brevo's SMTP settings |
| Password | Your Brevo SMTP key |
| Minimum interval per user | Keep the default initially |

Save the settings. Never commit or share the SMTP key. If it is exposed, revoke it and generate a replacement in Brevo.

## 3. Brand the Supabase email template

After custom SMTP is enabled, open **Authentication → Email Templates** and update the Magic Link template. Keep the Supabase confirmation URL variable exactly as provided in the editor (usually `{{ .ConfirmationURL }}`).

Suggested subject:

`Your secure Maviyo Music sign-in link`

Suggested body copy:

`Hello,

Use the button below to securely sign in to Maviyo Music.

Sign in to Maviyo Music

If you did not request this email, you can ignore it. This link is for your account only.

Maviyo Music`

Use the template editor's supported button/link syntax and preserve its confirmation URL variable. Do not paste the link as a fixed URL.

## 4. Test

1. Confirm the sender domain is authenticated in Brevo.
2. In Supabase, confirm custom SMTP is enabled and saved.
3. Open the deployed Maviyo website in a private/incognito window.
4. Request a sign-in link using an email address you control.
5. Confirm the message arrives from your verified Maviyo sender and that the link returns to the deployed site.
6. Check Brevo transactional email logs and Supabase Auth logs if it does not arrive.

## Important

- Maviyo's browser code never needs the Brevo SMTP key.
- Supabase Auth sends the sign-in email through Brevo; this is not a separate Brevo API call from the website.
- Keep authentication email separate from promotional/newsletter mail.
- If you do not own a domain yet, pause at step 1 rather than entering a made-up sender address.
