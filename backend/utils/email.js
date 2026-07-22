const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    family: 4, // Force IPv4 — prevents ENETUNREACH on networks without IPv6
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 15000
});

const sendBookingEmail = async (userEmail, userName, eventTitle) => {
    try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'abcd efgh ijkl mnop') {
            console.log(`⚠️ EMAIL credentials not configured. Skipping booking confirmation email for ${userEmail}.`);
            return;
        }
        const mailOptions = {
            from: `"EventBooker" <${process.env.EMAIL_USER}>`,
            to: userEmail,
            subject: `Booking Confirmed: ${eventTitle}`,
            text: `Hi ${userName}!\n\nYour booking for the event "${eventTitle}" is successfully confirmed.\n\nThank you for choosing EventBooker!`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #111;">Hi ${userName}!</h2>
          <p style="color: #444; font-size: 16px;">Your booking for the event <strong>${eventTitle}</strong> has been successfully confirmed.</p>
          <p style="color: #666; font-size: 14px;">Thank you for choosing <strong>EventBooker</strong>.</p>
        </div>
      `
        };
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully to', userEmail);
    } catch (error) {
        console.error('Error sending email:', error.message || error);
    }
};

const sendOTPEmail = async (userEmail, otp, type) => {
    try {
        console.log(`\n========================================`);
        console.log(`🔑 [OTP CODE for ${userEmail}]: ${otp} (${type})`);
        console.log(`========================================\n`);

        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'abcd efgh ijkl mnop') {
            console.log(`⚠️ EMAIL credentials not configured or placeholder. OTP (${otp}) shown above in server logs.`);
            return;
        }

        const title = type === 'account_verification' ? 'Verify your EventBooker Account' : 'EventBooker Booking Verification';
        const msg = type === 'account_verification'
            ? 'Please use the following OTP to verify your new EventBooker account.'
            : 'Please use the following OTP to verify and confirm your event booking.';

        const mailOptions = {
            from: `"EventBooker" <${process.env.EMAIL_USER}>`,
            to: userEmail,
            subject: title,
            text: `${title}\n\n${msg}\n\nYour OTP Code is: ${otp}\n\nThis code expires in 5 minutes. If you did not request this code, please ignore this email.`,
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 30px; border: 1px solid #eee; border-radius: 10px; max-width: 480px; margin: 0 auto;">
                    <h2 style="color: #111; margin-bottom: 10px;">${title}</h2>
                    <p style="color: #555; font-size: 16px; margin-bottom: 25px;">${msg}</p>
                    <div style="margin: 20px auto; padding: 18px 24px; font-size: 28px; font-weight: bold; background: #f8f8fa; border-radius: 8px; border: 1px solid #e2e2e8; color: #d946ef; width: max-content; letter-spacing: 6px;">
                        ${otp}
                    </div>
                    <p style="color: #888; font-size: 13px; margin-top: 25px;">This code expires in 5 minutes. If you didn't request this, please ignore this email.</p>
                </div>
            `
        };
        await transporter.sendMail(mailOptions);
        console.log(`OTP sent to ${userEmail} for ${type}`);
    } catch (error) {
        console.error('Error sending OTP email:', error.message || error);
    }
};

module.exports = { sendBookingEmail, sendOTPEmail };