"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const sendEmail = async ({ to, subject, html, }) => {
    // TODO: Configure transporter with config.service.ts / env variables
    console.log(`Sending email to ${to} | Subject: ${subject}`);
    console.log(html);
};
exports.sendEmail = sendEmail;
//# sourceMappingURL=mail.util.js.map