const nodemailer = require('nodemailer');
require('dotenv').config();


const mail = async (email , username) => {
    try {
        const transport = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASS
            }
        });

        const message = {
            from:process.env.EMAIL,
            to: email,
            
           
            subject: '🎉 Welcome to Our E-Commerce Platform',

            html: `
            <div style="
                font-family: Arial, sans-serif;
                max-width: 600px;
                margin: auto;
                border: 1px solid #ddd;
                border-radius: 10px;
                overflow: hidden;
            ">

                <div style="
                    background-color: #387ed1;
                    color: white;
                    padding: 20px;
                    text-align: center;
                ">
                    <h1>Welcome ${username}! 🎉</h1>
                </div>

                <div style="padding: 30px;">

                    <h2>Hello ${username},</h2>

                    <p>
                        Your account has been created successfully.
                    </p>

                    <p>
                        Thank you for joining our E-Commerce platform.
                        You can now explore products, manage your account,
                        and enjoy a seamless shopping experience.
                    </p>

                    <div style="text-align:center; margin:30px 0;">
                        <a
                            href="http://localhost:5173"
                            style="
                                background:#387ed1;
                                color:white;
                                text-decoration:none;
                                padding:12px 25px;
                                border-radius:5px;
                                display:inline-block;
                            "
                        >
                            Visit Website
                        </a>
                    </div>

                    <p>
                        If you have any questions, feel free to contact our support team.
                    </p>

                    <p>
                        Regards,<br>
                        <strong>E-Commerce Team</strong>
                    </p>

                </div>

                <div style="
                    background:#f5f5f5;
                    padding:15px;
                    text-align:center;
                    color:#666;
                ">
                    © 2026 E-Commerce Platform. All Rights Reserved.
                </div>

            </div>
            `
        };

        await transport.sendMail(message);

        console.log('Your mail has been sent successfully');
    } catch (err) {
        console.log(err.message);
    }
};

module.exports = mail;