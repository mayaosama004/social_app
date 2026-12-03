
export const sendEmail = async ({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) => {
  // TODO: Configure transporter with config.service.ts / env variables
  console.log(`Sending email to ${to} | Subject: ${subject}`);
  console.log(html);
};