> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/auth/sso/google-workspace

# Google Workspace SSO Setup

Configure Google Workspace as a SAML IdP for Bytescale.

> Google Workspace does not currently support **request signing** or **response encryption**. Do not enable these settings for this IdP in the Bytescale Dashboard.

<a id="configure-the-saml-app"></a>

## Configure the SAML app

1. In the Google Admin console, go to Apps → Web and mobile apps.
2. Click "Add app" → "Add custom SAML app".
3. Enter an app name and description, then continue.
4. Download the IdP metadata XML and continue.
5. Set the ACS URL and Entity ID using the values from the Bytescale SSO modal.
6. Set `Name ID Format` to `Unspecified` and `Name ID` to `Primary email`.
7. Add attribute mappings:

   | App attribute | Value |
   | --- | --- |
   | `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/email` | Primary email |
   | `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/firstName` | First name |
   | `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/lastName` | Last name |
8. Group membership is not required for Bytescale SSO.
9. Finish the app setup.
10. Paste the IdP metadata XML into the Bytescale SSO modal and save.
11. Verify each email domain by clicking it in the SSO IdP table.

    > Bytescale will not use your IdP until the domain is verified, and it will check the domain for up to 72 hours.

<a id="other-sso-guides"></a>

## Other SSO guides

[SSO Overview Read the docs](https://www.bytescale.com/docs/auth/sso.md)

[Microsoft Entra ID Read the docs](https://www.bytescale.com/docs/auth/sso/microsoft-entra-id.md)

[Okta Read the docs](https://www.bytescale.com/docs/auth/sso/okta.md)
