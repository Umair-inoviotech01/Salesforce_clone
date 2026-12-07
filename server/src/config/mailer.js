import nodemailer from 'nodemailer';

function createTransporter() {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.trim();

  if (!user || !pass) {
    return null;
  }

  if (process.env.EMAIL_HOST?.trim()) {
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST.trim(),
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: Number(process.env.EMAIL_PORT) === 465,
      auth: { user, pass },
    });
  }

  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE?.trim() || 'gmail',
    auth: { user, pass },
  });
}

export async function sendVerificationEmail({ to, code, firstName = '' }) {
  const transporter = createTransporter();
  const from =
    process.env.EMAIL_FROM?.trim() ||
    (process.env.EMAIL_USER?.trim()
      ? `"Salesforce Account Verification" <${process.env.EMAIL_USER.trim()}>`
      : '"Salesforce Account Verification" <no-reply@salesforce-clone.local>');

  const greeting = firstName ? `Hi ${firstName},` : 'Hello Trailblazer,';
  const subject = `${code} is your Salesforce single-use verification code`;
  const text = [
    greeting,
    '',
    'Let’s get you verified. Enter this single-use code to continue:',
    '',
    `Single-use code: ${code}`,
    '',
    'This code expires in 15 minutes. Never share your single-use code with anyone.',
    '',
    '— Salesforce Clone Verification',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; background:#eef6fe; padding:32px 16px;">
      <div style="max-width:520px; margin:0 auto; background:#ffffff; border-radius:16px; padding:32px; border:1px solid #d8dde6;">
        <img src="https://c.salesforce.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/salesforce_logo.svg" alt="Salesforce" style="height:44px; margin-bottom:20px;" />
        <h1 style="color:#032d60; font-size:22px; margin:0 0 12px;">Check your inbox for your single-use code.</h1>
        <p style="color:#181818; font-size:15px; line-height:1.5; margin:0 0 16px;">${greeting}</p>
        <p style="color:#181818; font-size:15px; line-height:1.5; margin:0 0 20px;">
          Enter the 6-digit single-use code below to verify your email address (<strong>${to}</strong>):
        </p>
        <div style="background:#f4f8fe; border:1px solid #cfe2ff; border-radius:12px; padding:18px; text-align:center; letter-spacing:8px; font-size:32px; font-weight:700; color:#032d60; margin-bottom:20px;">
          ${code}
        </div>
        <p style="color:#5c6b73; font-size:13px; line-height:1.5; margin:0;">
          This code expires in 15 minutes. <strong>Never share your single-use code with anyone.</strong>
        </p>
      </div>
    </div>
  `;

  if (!transporter) {
    console.log(`[Email Verification - Dev Console Mode] Code for ${to}: ${code}`);
    return { delivered: false, devMode: true };
  }

  await transporter.sendMail({ from, to, subject, text, html });
  return { delivered: true, devMode: false };
}
