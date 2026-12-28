> Bytescale documentation for AI agents. Append `.md` to any docs URL for Markdown. Index of all docs: https://www.bytescale.com/llms.txt. HTML version of this page: https://www.bytescale.com/docs/auth/sso/okta

# Okta SSO Setup

Configure Okta as a SAML IdP for Bytescale.

<a id="configure-the-saml-app"></a>

## Configure the SAML app

1. In Okta Admin Console, create a new App Integration.
2. Select `SAML 2.0` as the sign-on method.
3. Set the Single sign-on URL to the Bytescale ACS URL.
4. Set the Audience URI (SP Entity ID) to the Bytescale Entity ID.
5. Enable "Use this for Recipient URL and Destination URL".
6. Set `Name ID format` to `Unspecified` and `Application username` to `Email`.
7. Configure these attribute statements:

   | Name | Name format | Value |
   | --- | --- | --- |
   | email | Unspecified | user.email |
   | firstName | Unspecified | user.firstName |
   | lastName | Unspecified | user.lastName |
8. Group membership is not required for Bytescale SSO.
9. Save the app.
10. Download or copy the IdP metadata XML from the Sign On tab and paste it into Bytescale.
11. Verify each email domain by clicking it in the SSO IdP table.

    > Bytescale will not use your IdP until the domain is verified, and it will check the domain for up to 72 hours.

<a id="other-sso-guides"></a>

## Other SSO guides

[SSO Overview Read the docs](https://www.bytescale.com/docs/auth/sso.md)

[Microsoft Entra ID Read the docs](https://www.bytescale.com/docs/auth/sso/microsoft-entra-id.md)

[Google Workspace Read the docs](https://www.bytescale.com/docs/auth/sso/google-workspace.md)
