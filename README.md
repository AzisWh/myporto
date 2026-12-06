<h2 align="center">
  Portfolio Website<br/>
  <a href="https://aziswh-portofolio.vercel.app/" target="_blank">aziswh</a>
</h2>

## Contact form setup

1. Create a form in the [Formspree dashboard](https://formspree.io/).
2. Set the email address that should receive messages and verify it when Formspree asks.
3. Copy the form ID from the dashboard into `REACT_APP_FORMSPREE_FORM_ID` in a local `.env` file at the project root. Use `.env.example` as a template. `.env` is ignored by Git.
4. Run `npm install`, then `npm start`.
5. For the deployed site, add the same variable in Vercel Project Settings → Environment Variables, then redeploy.
