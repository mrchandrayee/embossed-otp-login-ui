# Embossed OTP Login UI

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/embossed-otp-login-ui/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, front-end recreation of the video titled **Embossed OTP Login UI**.

## Included
- Dark navy embossed / neumorphic login card
- Mobile number entry screen with +91 prefix
- Six separate OTP inputs with auto-advance and backspace navigation
- Paste support for a six-digit OTP
- Verify OTP and incorrect OTP feedback
- 25-second resend countdown
- Responsive mobile layout
- No framework or external dependencies

## Run
Extract the ZIP and open `index.html` in a modern browser.

Alternatively:
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Demo flow
1. Enter any valid 10-digit mobile number.
2. Click **Send OTP**.
3. Enter `123456`.
4. Click **Verify OTP**.

## Important
This is a runnable front-end demo. It does not send an SMS and does not authenticate against a real server. The demo OTP is `123456`. For production, connect an OTP provider/backend, add rate limiting, expiry and server-side verification.

## Source extraction note
The video clearly shows the title, login screens, six OTP boxes, button labels, resend countdown and a readable `.otp` CSS rule. Those visible details and declarations are reproduced. The complete supporting HTML, CSS and JavaScript are reconstructed to make the project runnable; they are not claimed to be the original unseen source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
