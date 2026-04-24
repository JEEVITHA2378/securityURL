import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime

def send_email_alert(url, risk_score, result, receiver_email):
    """
    Sends an HTML email alert after every URL analysis.
    Supports Safe, Medium, and Phishing results with dynamic styling.
    """
    # Email credentials
    sender_email = "jeevithas012@gmail.com"
    app_password = "fjcf wgfk drlm doce"
    logo_url = "https://static.vecteezy.com/system/resources/previews/010/161/639/original/lock-icon-protection-icon-security-padlock-png.png"

    # Current timestamp
    now = datetime.now().strftime("%d %b %Y, %I:%M %p")

    # Dynamic colors and text based on result
    if result == "Phishing":
        header_gradient = "linear-gradient(135deg, #dc2626, #991b1b)"
        status_label = "PHISHING THREAT"
        title_text = "Threat Detected"
        subject_icon = "!!"
        body_text = f'Our AI engine has flagged the following URL as a <strong style="color:#dc2626;">phishing threat</strong>. Do <strong>NOT</strong> click or share this link.'
        url_box_bg = "#fef2f2"
        url_box_border = "#fecaca"
        url_label_color = "#991b1b"
        url_link_color = "#dc2626"
        score_color = "#dc2626"
        status_badge_bg = "#dc2626"
    elif result == "Medium":
        header_gradient = "linear-gradient(135deg, #d97706, #92400e)"
        status_label = "MEDIUM RISK"
        title_text = "Suspicious URL Found"
        subject_icon = "!"
        body_text = f'Our AI engine found <strong style="color:#d97706;">suspicious patterns</strong> in this URL. Proceed with caution before clicking.'
        url_box_bg = "#fffbeb"
        url_box_border = "#fde68a"
        url_label_color = "#92400e"
        url_link_color = "#d97706"
        score_color = "#d97706"
        status_badge_bg = "#d97706"
    else:
        header_gradient = "linear-gradient(135deg, #059669, #065f46)"
        status_label = "SAFE"
        title_text = "Domain Verified Safe"
        subject_icon = "OK"
        body_text = f'Our AI engine has verified this URL as <strong style="color:#059669;">safe</strong>. No malicious patterns were detected.'
        url_box_bg = "#ecfdf5"
        url_box_border = "#a7f3d0"
        url_label_color = "#065f46"
        url_link_color = "#059669"
        score_color = "#059669"
        status_badge_bg = "#059669"

    try:
        # Create the email message
        msg = MIMEMultipart("alternative")
        msg['From'] = f"SecureURL <{sender_email}>"
        msg['To'] = receiver_email
        msg['Subject'] = f"[{subject_icon}] SecureURL AI -- {result} -- {url}"

        # Plain text fallback
        plain_body = f"""URL Analysis Complete!

Result: {result}
URL: {url}
Risk Score: {risk_score}%
Analyzed At: {now}"""

        # HTML body with dynamic styling
        html_body = f"""
<html>
<body style="margin:0; padding:0; background-color:#f1f5f9; font-family: 'Segoe UI', Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9; padding: 30px 0;">
    <tr>
      <td align="center">
        <table width="520" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
          
          <!-- Header -->
          <tr>
            <td style="background: {header_gradient}; padding: 30px; text-align:center;">
              <img src="{logo_url}" alt="SecureURL Logo" style="width:50px; height:50px; margin-bottom:12px; filter: brightness(0) invert(1);">
              <h1 style="color:#ffffff; font-size:22px; margin:0; font-weight:700; letter-spacing:-0.5px;">SecureURL AI</h1>
              <p style="color:rgba(255,255,255,0.8); font-size:13px; margin:4px 0 0 0; font-weight:500;">{title_text}</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 28px 30px;">
              
              <!-- Status Badge -->
              <table cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                <tr>
                  <td style="background-color:{status_badge_bg}; color:#ffffff; font-size:11px; font-weight:700; padding:6px 14px; border-radius:20px; letter-spacing:1px;">
                    {status_label}
                  </td>
                </tr>
              </table>

              <p style="color:#334155; font-size:14px; margin:0 0 20px 0; line-height:1.6;">
                {body_text}
              </p>

              <!-- URL Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color:{url_box_bg}; border: 1px solid {url_box_border}; border-radius:8px; margin-bottom:20px;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <p style="color:{url_label_color}; font-size:11px; font-weight:700; text-transform:uppercase; margin:0 0 6px 0; letter-spacing:0.5px;">Analyzed URL</p>
                    <a href="{url}" style="color:{url_link_color}; font-size:13px; word-break:break-all; font-weight:600; text-decoration:underline;">{url}</a>
                  </td>
                </tr>
              </table>

              <!-- Stats Row -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
                <tr>
                  <td width="33%" style="padding-right:6px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:8px;">
                      <tr>
                        <td style="padding:14px 10px; text-align:center;">
                          <p style="color:#94a3b8; font-size:10px; font-weight:700; text-transform:uppercase; margin:0 0 4px 0;">Result</p>
                          <p style="color:{score_color}; font-size:16px; font-weight:800; margin:0;">{result}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="33%" style="padding:0 3px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:8px;">
                      <tr>
                        <td style="padding:14px 10px; text-align:center;">
                          <p style="color:#94a3b8; font-size:10px; font-weight:700; text-transform:uppercase; margin:0 0 4px 0;">Risk Score</p>
                          <p style="color:{score_color}; font-size:16px; font-weight:800; margin:0;">{risk_score}%</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="33%" style="padding-left:6px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:8px;">
                      <tr>
                        <td style="padding:14px 10px; text-align:center;">
                          <p style="color:#94a3b8; font-size:10px; font-weight:700; text-transform:uppercase; margin:0 0 4px 0;">Time</p>
                          <p style="color:#334155; font-size:12px; font-weight:700; margin:0;">{now}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="color:#64748b; font-size:12px; line-height:1.6; margin:0; border-top:1px solid #e2e8f0; padding-top:16px;">
                This alert was generated automatically by <strong>SecureURL AI</strong>.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f8fafc; padding: 16px 30px; text-align:center; border-top:1px solid #e2e8f0;">
              <p style="color:#94a3b8; font-size:10px; margin:0;">SecureURL - Sentinel Logic Security Engine</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
"""

        # Attach both plain text and HTML
        msg.attach(MIMEText(plain_body, 'plain'))
        msg.attach(MIMEText(html_body, 'html'))

        # Connect to Gmail SMTP server on port 587
        server = smtplib.SMTP("smtp.gmail.com", 587)

        # Upgrade connection to TLS
        server.starttls()

        # Login with app password
        server.login(sender_email, app_password)

        # Send the email
        server.send_message(msg)

        # Close connection
        server.quit()

        print(f"[SUCCESS] Email alert sent for {url} (Result: {result}, Risk: {risk_score}%)")

    except Exception as e:
        print(f"[ERROR] Failed to send email alert. Details: {e}")

