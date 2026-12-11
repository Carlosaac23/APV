interface AccountEmailContent {
  name: string;
  action: string;
  actionUrl: string;
  description: string;
  notice: string;
}

const logoUrl = 'https://apv-veterinarian.site/email-logo.png';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createAccountEmail({
  name,
  action,
  actionUrl,
  description,
  notice,
}: AccountEmailContent) {
  const displayName = typeof name === 'string' ? name.trim() : '';
  const greeting = displayName ? `Hi ${displayName},` : 'Hi,';
  const link = escapeHtml(actionUrl);

  return {
    subject: `${action} | APV`,
    text: [greeting, description, `${action}: ${actionUrl}`, notice, 'APV'].join('\n\n'),
    html: `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <title>${action} | APV</title>
    <style>
      @media (prefers-color-scheme: dark) {
        .canvas { background-color: #0b1728 !important; }
        .card { background-color: #14263a !important; border-color: #334b63 !important; }
        .heading { color: #f0f9ff !important; }
        .copy { color: #dbeafe !important; }
        .note { color: #bfdbfe !important; }
        .rule { border-color: #334b63 !important; }
        .fallback { color: #7dd3fc !important; }
      }
    </style>
  </head>
  <body style="margin:0;padding:0">
    <div lang="en" dir="ltr" class="canvas" style="background-color:#f0f9ff">
      <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">${description}</div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td align="center" style="padding:28px 12px">
            <!--[if mso]><table role="presentation" width="560" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
            <table class="card" role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background-color:#fff;border:1px solid #bae6fd;border-radius:20px;font-family:Arial,Helvetica,sans-serif">
              <tr>
                <td height="8" bgcolor="#00a9ed" style="height:8px;font-size:0;line-height:0;border-radius:19px 19px 0 0">&nbsp;</td>
              </tr>
              <tr>
                <td style="padding:24px 24px 0">
                  <img src="${logoUrl}" alt="APV" width="140" height="50" style="display:block;width:140px;height:50px;background-color:#fff;border-radius:8px;color:#0b304b;font-size:20px;font-weight:bold">
                </td>
              </tr>
              <tr>
                <td style="padding:24px">
                  <h1 class="heading" style="margin:0 0 16px;color:#0b304b;font-size:28px;line-height:34px">${action}</h1>
                  <p class="copy" style="margin:0 0 8px;color:#334155;font-size:16px;line-height:24px">${escapeHtml(greeting)}</p>
                  <p class="copy" style="margin:0 0 24px;color:#334155;font-size:16px;line-height:24px">${description}</p>
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                    <tr>
                      <td bgcolor="#0369a1" style="border-radius:10px;mso-padding-alt:12px 22px">
                        <a href="${link}" style="display:inline-block;padding:12px 22px;border-radius:10px;color:#fff;font-size:16px;font-weight:bold;line-height:24px;text-decoration:none;mso-padding-alt:0">${action}</a>
                      </td>
                    </tr>
                  </table>
                  <p class="note" style="margin:24px 0 4px;color:#475569;font-size:14px;line-height:21px">If the button doesn't work, copy and paste this link into your browser:</p>
                  <p style="margin:0;font-size:14px;line-height:21px;word-break:break-all">
                    <a class="fallback" href="${link}" style="color:#075985;text-decoration:underline;word-break:break-all">${link}</a>
                  </p>
                  <p class="note rule" style="margin:24px 0 0;padding-top:16px;border-top:1px solid #e0f2fe;color:#475569;font-size:14px;line-height:21px">${notice}</p>
                </td>
              </tr>
            </table>
            <!--[if mso]></td></tr></table><![endif]-->
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`,
  };
}
