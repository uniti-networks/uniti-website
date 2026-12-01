import type { LegalDocument } from "./types";

const ghanaPrivacy: LegalDocument = {
  status: "final",
  title: "Privacy Policy",
  country: "Ghana",
  path: "/privacy/ghana",
  description: "Privacy Policy for the Uniti app in Ghana.",
  lastUpdated: "December 1st, 2026",
  intro: null,
  sections: [
    {
      id: "who-we-are", heading: "1. Who we are",
      content: <>
        <p>This policy explains what information the Uniti app collects about you, why, and what choices you have. It applies to everyone who uses Uniti in Ghana.</p>
        <p>Uniti is provided by Uniti Networks Ltd, 127 Daneland, Barnet, EN4 8QB, England ("we", "us"). We are the data controller for your information.</p>
        <p><strong>Contact us about privacy:</strong> privacy@unitinetworks.com</p>
      </>,
    },
    {
      id: "information-we-collect", heading: "2. What information we collect",
      content: <>
        <p>We collect only the information below. You can see your goals, progress and profile details in the app.</p>
        <div className="legal-table" role="region" aria-label="Information we collect" tabIndex={0}><table>
          <thead><tr><th scope="col">Type</th><th scope="col">Examples</th><th scope="col">Where it comes from</th></tr></thead>
          <tbody>
            <tr><td>Account details</td><td>Phone number</td><td>You, when you sign up</td></tr>
            <tr><td>Identity check (KYC)</td><td>Name, gender, photo</td><td>You, when you upload a picture of your Ghana Card and take a selfie</td></tr>
            <tr><td>Your goals</td><td>The goals you choose (for example saving money, finding work, learning a skill) and which one matters most to you</td><td>You, in the app</td></tr>
            <tr><td>App activity</td><td>Which screens you open, milestones you reach, messages you read</td><td>The Uniti app</td></tr>
            <tr><td>Phone usage</td><td>Which apps in the Uniti app suite you open and for how long. The usage access permission lets the Uniti app see usage of all apps on your phone, but we only collect and keep data about apps in the Uniti suite.</td><td>Your phone's usage access setting, when you enable this permission</td></tr>
            <tr><td>Device details</td><td>App version</td><td>Your phone</td></tr>
            <tr><td>Partner details</td><td>If you got your phone through a device financier, a reference that links your account to that programme</td><td>That partner</td></tr>
            <tr><td>Calls and support</td><td>When we called you, whether we reached you, what we talked about, and anything you tell us about yourself.</td><td>You, when we call you or you contact us</td></tr>
          </tbody>
        </table></div>
      </>,
    },
    {
      id: "how-we-use-it", heading: "3. How we use it, and why we are allowed to",
      content: <>
        <p>We use your information only for the purposes below. For each one we explain why.</p>
        <div className="legal-table" role="region" aria-label="How we use information" tabIndex={0}><table>
          <thead><tr><th scope="col">What we do</th><th scope="col">Why</th></tr></thead>
          <tbody>
            <tr><td>Create your account and run the app</td><td>Needed to provide the service</td></tr>
            <tr><td>Send you coaching tips and reminders based on your goals and activity, in the app and by SMS, WhatsApp or phone call</td><td>So we can send you tips that fit your goals (needed to provide the service); you can turn notifications off</td></tr>
            <tr><td>Use your phone usage (apps in the Uniti suite) to suggest useful services, track progress on your goals and provide rewards</td><td>Your consent. You can withdraw it at any time in your phone settings.</td></tr>
            <tr><td>Call you to welcome you and help you get started and answer your questions</td><td>Needed to provide the service</td></tr>
            <tr><td>Check your identity when you sign up, using the picture of your Ghana card and your selfie, so we know who we send rewards to and can prevent fraud</td><td>Your consent. The identity check is optional and you can use Uniti without it. You can ask us to delete this information at any time.</td></tr>
            <tr><td>Fix problems, keep the app secure and prevent misuse</td><td>Our legitimate interest in a safe, working app</td></tr>
            <tr><td>Improve Uniti and measure whether it helps people, using combined, de-identified data</td><td>Our legitimate interest</td></tr>
            <tr><td>Share programme results with partners in a form that does not identify you</td><td>Our legitimate interest</td></tr>
            <tr><td>Meet legal duties and answer lawful requests from authorities</td><td>Legal obligation</td></tr>
          </tbody>
        </table></div>
        <p>We do not sell your personal information. We do not use it for advertising by other companies.</p>
      </>,
    },
    {
      id: "ai-coaching", heading: "4. How our AI coaching works",
      content: <>
        <p>Uniti uses artificial intelligence (AI) to choose which tip or reminder to send you and when. It looks at your goals and your activity in the apps in Uniti's suite. To do this, we send that information to our AI provider (section 5).</p>
        <p>The AI only decides <strong>which message to send you</strong>. It does not write the message itself. Messages are written or manually checked by our team. It does not make decisions about money, loans, jobs or anything else with a legal or similarly serious effect on you.</p>
        <p>We also use AI to read the picture of your Ghana Card.</p>
        <p>AI can make mistakes; our tips are general guidance, not professional advice.</p>
        <p>You have the right not to be subject to decisions made only by automated means that seriously affect you. If you want a person to review how Uniti treats you, or want to stop personalised messages, contact us (section 1).</p>
      </>,
    },
    {
      id: "who-we-share-it-with", heading: "5. Who we share it with",
      content: <>
        <p>We share personal information only with the organisations below, and only what they need.</p>
        <ul>
          <li><strong>Service providers</strong> who run parts of Uniti for us under contract. They may only use your information to provide their service to us — not for their own purposes:
            <ul>
              <li><strong>Cloud hosting and infrastructure:</strong> Google Cloud / Firebase, Amazon Web Services (AWS), and Railway (application and database hosting).</li>
              <li><strong>AI services:</strong> OpenAI, and Google Gemini / OpenRouter (used to read and validate ID documents).</li>
              <li><strong>Messages, calls and notifications:</strong> our SMS and call provider Arkesel, WhatsApp (Meta), and OneSignal (push notifications).</li>
              <li><strong>Crash reporting and diagnostics:</strong> Firebase Crashlytics.</li>
              <li><strong>Analytics and support tools:</strong> Metabase, Notion and Dust (an AI assistant our support team uses). Our team uses them to measure how Uniti is used and to record and follow up on support calls.</li>
            </ul>
          </li>
          <li><strong>The partner you got your phone through</strong>: only whether you joined and how actively you use Uniti, unless you agree to more.</li>
          <li><strong>App providers in our suite</strong> (de-identified): so that they can track the number of users who discovered and engaged with their app through Uniti.</li>
          <li><strong>Research partners</strong>: only if you separately agree to join a research study. You will get its own information sheet and consent form, and saying no does not affect your use of Uniti.</li>
          <li><strong>Authorities</strong>, when the law requires it.</li>
          <li><strong>A new owner</strong>, if Uniti or part of it is sold or merged. They must keep this policy or tell you about changes.</li>
        </ul>
        <p><strong>Information stored outside Ghana.</strong> Our service providers store and process your information outside Ghana — for example, in the United States and the European Union (the Netherlands and France). We use providers that commit by contract to protect your information and to use it only on our instructions, and that apply strong security.</p>
      </>,
    },
    {
      id: "keeping-and-protecting", heading: "6. How long we keep it, and how we protect it",
      content: <>
        <p><strong>Keeping.</strong> We keep your information while your account is active. You can ask us to delete your account at any time by clicking on "Delete account" in the app or emailing support@unitinetworks.com, and we will delete or de-identify your personal information within 7 days. We also delete or de-identify your information if you do not use Uniti for 24 months. We may keep some records longer if the law requires it.</p>
        <p><strong>Protecting.</strong> We use encryption, access controls and secure cloud hosting. Only staff and partners who need your information can see it. If a security breach puts your information at risk, we will inform the Data Protection Commission and you as soon as reasonably practicable after we discover it, and tell you what you can do to protect yourself.</p>
        <p><strong>Children.</strong> Uniti is for people aged 18 and over. We do not knowingly collect information from children. If we learn that a child has signed up, we will delete their information.</p>
      </>,
    },
    {
      id: "your-rights", heading: "7. Your rights",
      content: <>
        <p>Under Ghana's Data Protection Act, 2012 (Act 843) you can:</p>
        <ul>
          <li><strong>Be informed</strong> about how we use your information (this policy)</li>
          <li><strong>See</strong> the information we hold about you and get a copy</li>
          <li><strong>Correct</strong> information that is wrong, incomplete or out of date</li>
          <li><strong>Delete</strong> your information or your account</li>
          <li><strong>Object</strong> to us using your information for a purpose, or stop personalised messages</li>
          <li><strong>Withdraw consent</strong> you gave, such as phone usage access or identity check — this does not affect what we did before</li>
          <li><strong>Ask for a person</strong> to review a decision made only by automated means</li>
          <li><strong>Claim compensation</strong> if you suffer damage because we broke the law</li>
        </ul>
        <p><strong>How:</strong> email privacy@unitinetworks.com. Someone you trust can also ask for you if you give them permission. We may ask you to confirm who you are. We will reply within 21 days and will not charge you.</p>
        <p><strong>Complaints.</strong> If you are not happy with our answer, you can complain to the Data Protection Commission of Ghana at <a href="https://www.dataprotection.org.gh/">dataprotection.org.gh</a>.</p>
      </>,
    },
    {
      id: "changes-to-this-policy", heading: "8. Changes to this policy",
      content: <p>If we change this policy in a way that matters, we will tell you in the app before the change takes effect. Where the law requires, we will ask for your consent again.</p>,
    },
  ],
};

export default ghanaPrivacy;
