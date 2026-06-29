const EMAILJS_API_URL = 'https://api.emailjs.com/api/v1.0/email/send';

export const EMAILJS_SERVICE_ID = 'service_4akhkgp';
export const EMAILJS_TEMPLATE_ID = 'template_qhcke04';

export type EmailTemplateParams = Record<string, string>;

const getEmailJsPublicKey = () => import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? '';

export const isEmailJsConfigured = () => Boolean(getEmailJsPublicKey());

export const sendEmailJsTemplate = async (templateParams: EmailTemplateParams) => {
  const publicKey = getEmailJsPublicKey();

  if (!publicKey) {
    throw new Error('missing_public_key');
  }

  const response = await fetch(EMAILJS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: publicKey,
      template_params: templateParams,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'emailjs_request_failed');
  }
};
