const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();
const User = require('../../Database/Models/users.js');

const EMAIL = process.env.EMAIL;
const PASSWORD = process.env.PASSWORD;

const header = `
<div style="text-align: center; background-color: #0d1b2a; padding: 0;">
    <img 
        src="cid:emailHeaderImage" 
        alt="CollabSpace" 
        style="
            width: 100%;
            height: auto;
            max-width: 100%;
            display: block;
            object-fit: contain;
            margin: 0 auto;
        "
        loading="lazy"
    />
</div>`;


const footer = `
<footer style="background-color: #001f3f; color: #adb5bd; text-align: center; padding: 20px; font-size: 13px;">
    <p>You’re receiving this email because you registered on <strong>CampusNest</strong>.</p>
    <p>&copy; ${new Date().getFullYear()} CampusNest. All rights reserved.</p>
</footer>`;

const logoPath = path.join(__dirname, '../Assets/EmailHeader.png');

const sendEmail = (req, res) => {
    const { email, subject, text, html } = req.body;
    console.log(email);
    

    if (!email) {
        return res.status(400).send('Email is required.');
    }

    const mainContent = `
        <main style="padding: 40px 30px; background: linear-gradient(to right, #001f3f, #003366); color: #ffffff; font-family: 'Segoe UI', sans-serif;">
            ${html || `
                <h2 style="color: #00d4ff; font-size: 28px;">🏠 Welcome to CampusNest!</h2>
                <p style="font-size: 17px; line-height: 1.7; margin-top: 20px;">
                    You've joined <strong>India’s first student-centric housing platform</strong> designed to make your search for hostels and PGs easier, safer, and brokerage-free.
                </p>

                <ul style="margin-top: 20px; font-size: 16px; padding-left: 20px; line-height: 1.6;">
                    <li>🔒 <strong>Verified Listings</strong> — Trustworthy properties reviewed by our verifiers.</li>
                    <li>📍 <strong>Location-Based Search</strong> — Find hostels/PGs near your college with smart filters.</li>
                    <li>📸 <strong>Virtual Tours</strong> — Explore properties via images, videos, and student reviews.</li>
                    <li>💬 <strong>Direct Chat with Owners</strong> — No middlemen, no extra costs.</li>
                </ul>

                <p style="margin-top: 25px; font-size: 16px;">
                    Whether you're a fresher arriving in a new city or a senior looking for a better place — CampusNest is your trusted buddy in finding the right home, away from home.
                </p>

                <div style="margin-top: 35px; text-align: center;">
                    <a href="http://localhost:3000" style="
                        background-color: #00d4ff;
                        color: #001f3f;
                        padding: 14px 28px;
                        border-radius: 6px;
                        font-weight: bold;
                        text-decoration: none;
                        font-size: 16px;
                        display: inline-block;
                        transition: background 0.3s ease;
                    " onmouseover="this.style.background='#00bcd4'" onmouseout="this.style.background='#00d4ff'">
                        🔍 Start Exploring
                    </a>
                </div>

                <p style="margin-top: 40px; font-size: 14px; color: #d3d3d3;">
                    Questions? Visit our <a href="http://localhost:3000" style="color: #00d4ff;">Help Center</a> or reply to this email.
                </p>
            `}
        </main>`;



    const fullHtml = `
        ${header}
        ${mainContent}
        ${footer}
    `;

    const mailOptions = {
        from: EMAIL,
        to: email,
        subject: subject || "🎉 Welcome to CampusNest – Your Student Housing Buddy!",
        text: text || "Welcome to CampusNest! Your trusted platform for verified, affordable student accommodations.",
        html: fullHtml,
        attachments: [
            {
                filename: 'EmailHeader.png',
                path: logoPath,
                cid: 'emailHeaderImage'
            }
        ]
    };

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: EMAIL,
            pass: PASSWORD,
        },
    });

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error occurred:', error);
            return res.status(500).send(`Error sending email: ${error.message}`);
        } else {
            return res.status(200).send('Email sent successfully');
        }
    });
};

const generateOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000);
    return otp.toString().padStart(6, '0');
}

const sendOtp = async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).send('Email is required.');
    }
    try {
        const user = await User.findOne({
            where: { emailId: email }
        });
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        user.otp = generateOtp();
        await user.save();
        const otp = user.otp;

        const mainContent = `
        <main style="padding: 20px; font-family: Arial, sans-serif;">
            <h1 style="color: #2C3E50;">Your One-Time Password (OTP)</h1>
            <p style="font-size: 18px; margin: 10px 0;">Hello,</p>
            <p style="font-size: 16px; color: #7F8C8D; margin-bottom: 20px;">Please use the following OTP to complete your action:</p>
            <h2 style="font-size: 36px; color: #E74C3C; font-weight: bold;">${otp}</h2>
            <p style="font-size: 14px; color: #95A5A6;">This OTP is valid for 10 minutes.</p>
            <p>If you did not request this OTP, please ignore this message.</p>
        </main>`;

        const fullHtml = `
        ${header}
        ${mainContent}
        ${footer}
        `;

        const subject = "Reset Your Password - OTP Inside";
        const text = `You have received an OTP after clicking 'Forgot Password'. Use this OTP to reset your password.`;


        const mailOptions = {
            from: EMAIL,
            to: email,
            subject: subject || "Default Subject",
            text: text || "Default text",
            html: fullHtml,
            attachments: [
                {
                    filename: 'EmailHeader.png',
                    path: logoPath,
                    cid: 'emailHeaderImage' // This ID will be referenced in the HTML img tag
                }
            ],
        };

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: EMAIL,
                pass: PASSWORD,
            },
        });

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Error occurred:', error);
                return res.status(500).send(`Error sending email: ${error.message}`);
            } else {
                return res.status(200).send('Email sent successfully');
            }
        });
        return res.status(200).json({ message: 'OTP sent successfully : ', otp });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error retrieving user.', error });
    }

}

const verifyOtp = async (req, res) => {
    const { email, otp } = req.body;
    if (!email) {
        return res.status(400).send('Email is required.');
    };
    if (!otp) {
        return res.status(400).send('OTP is required.');
    }
    const user = await User.findOne({
        where: { emailId: email }
    });
    if (!user) {
        return res.status(404).json({ message: 'User not found.' });
    }
    try {
        if (user.otp !== otp) {
            return res.status(201).json({ message: 'Invalid OTP.' });
        }

        return res.status(200).json({ message: 'OTP verified successfully.' });


    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'An error occurred while verifying OTP.' });

    }
}


const sendRequestEmailToSwitchToVerifier = (req, res) => {
    const { email, adminEmail } = req.body;

    if (!email || !adminEmail) {
        return res.status(400).send('User and admin email are required.');
    }

    const verifierHtmlContent = `
        <main style="padding: 40px 30px; background: linear-gradient(to right, #1e3c72, #2a5298); color: #ffffff; font-family: 'Segoe UI', sans-serif;">
            <h2 style="color: #00d4ff; font-size: 28px; text-align: center;">🌟 Become a Verified CampusNest Contributor!</h2>
            <p style="font-size: 18px; line-height: 1.7; margin-top: 25px; text-align: center;">
                You're one step away from unlocking exclusive privileges and building trust in the CampusNest community.
            </p>

            <section style="margin-top: 35px; background: rgba(255,255,255,0.1); padding: 20px 25px; border-radius: 10px;">
                <h3 style="font-size: 20px; color: #ffe066;">📋 Required Documents:</h3>
                <ul style="margin-top: 15px; font-size: 17px; padding-left: 20px; line-height: 1.8;">
                    <li>🏠 <strong>Residential Address</strong> – Where you currently reside.</li>
                    <li>🖼️ <strong>Recent Photograph</strong> – A clear headshot for your profile.</li>
                    <li>🏦 <strong>Bank Account Details</strong> – To enable secure payments.</li>
                    <li>📜 <strong>Address Proof</strong> – Utility bill, rent agreement, etc.</li>
                    <li>📂 <strong>Bank Verification Document</strong> – Passbook copy or cheque.</li>
                    <li>🧾 <strong>Last 3 Months Bank Statement</strong> – For background checks.</li>
                </ul>
            </section>

            <p style="margin-top: 30px; font-size: 17px;">
                Kindly upload the above documents via our secure portal below or send them directly to <strong>${adminEmail}</strong>. Rest assured, your data is protected with end-to-end encryption. 🔐
            </p>

            <div style="margin-top: 35px; text-align: center;">
                <a href="mailto:${adminEmail}?subject=Verification%20Request&body=Hi%20Admin,%0AI%20need%20help%20with%20verification."
                 style="
                    background-color: #00d4ff;
                    color: #001f3f;
                    padding: 14px 28px;
                    border-radius: 8px;
                    font-weight: bold;
                    text-decoration: none;
                    font-size: 17px;
                    box-shadow: 0 4px 15px rgba(0, 212, 255, 0.4);
                    display: inline-block;
                    transition: background 0.3s ease;
                " onmouseover="this.style.background='#00bcd4'" onmouseout="this.style.background='#00d4ff'">
                    🚀 Upload Now & Get Verified
                </a>
            </div>

            <p style="margin-top: 40px; font-size: 15px; color: #d3d3d3; text-align: center;">
                <strong>Deadline:</strong> Please submit your documents by <strong>Friday, 11:59 PM</strong> to ensure priority processing.
            </p>

            <p style="margin-top: 20px; text-align: center; font-size: 14px; color: #b0bec5;">
                Thank you for helping us make CampusNest a safer, smarter place for every student. 💙
            </p>
        </main>`;

    const fullHtml = `
        ${header}
        ${verifierHtmlContent}
        ${footer}
    `;

    const mailOptions = {
        from: EMAIL,
        to: email,
        subject: "📑 Action Required: Submit Documents to Become a Verified Contributor",
        text: `To verify your identity as a CampusNest verifier, please send the following documents to ${adminEmail}: Address, Photo, Bank Details, Address Proof, Bank Proof, and Bank Statement.`,
        html: fullHtml,
        attachments: [
            {
                filename: 'EmailHeader.png',
                path: logoPath,
                cid: 'emailHeaderImage'
            }
        ]
    };

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: EMAIL,
            pass: PASSWORD,
        },
    });

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error occurred:', error);
            return res.status(500).send(`Error sending email: ${error.message}`);
        } else {
            return res.status(200).send('Verifier request email sent successfully');
        }
    });
};



module.exports = { sendEmail, sendOtp, verifyOtp, sendRequestEmailToSwitchToVerifier };
