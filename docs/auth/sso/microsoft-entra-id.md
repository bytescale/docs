> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/auth/sso/microsoft-entra-id

# Microsoft Entra ID SSO Setup

Configure Microsoft Entra ID (formerly Azure AD) as a SAML IdP for Bytescale.

<a id="configure-the-enterprise-application"></a>

## Configure the enterprise application

1. In Azure Portal, open Microsoft Entra ID → Enterprise applications.
2. Create a new non-gallery application.
3. Open Single sign-on and select `SAML`.
4. In Basic SAML Configuration, set Identifier (Entity ID) and Reply URL (ACS) using the Bytescale values.
5. In Attributes & Claims, set the Name ID format to `Unspecified` and set the source attribute to `user.mail`.

   > If `user.mail` is empty in your tenant, use `user.userprincipalname` instead.
6. Group membership is not required for Bytescale SSO.
7. Add these claims:

   | Name | Source attribute |
   | --- | --- |
   | http://schemas.xmlsoap.org/ws/2005/05/identity/claims/email | user.mail |
   | http://schemas.xmlsoap.org/ws/2005/05/identity/claims/firstName | user.givenname |
   | http://schemas.xmlsoap.org/ws/2005/05/identity/claims/lastName | user.surname |
8. Download the Federation Metadata XML and paste it into Bytescale.
9. Verify each email domain by clicking it in the SSO IdP table.

   > Bytescale will not use your IdP until the domain is verified, and it will check the domain for up to 72 hours.

<a id="other-sso-guides"></a>

## Other SSO guides

[SSO Overview Read the docs](https://www.bytescale.com/docs/auth/sso.md)

[Google Workspace Read the docs](https://www.bytescale.com/docs/auth/sso/google-workspace.md)

[Okta Read the docs](https://www.bytescale.com/docs/auth/sso/okta.md)
