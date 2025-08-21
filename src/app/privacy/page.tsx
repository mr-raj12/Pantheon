// app/privacy/page.tsx
import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

      <p className="mb-4">
        Pantheon25 (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) respects your privacy and is committed to
        protecting it. This Privacy Policy explains how we collect, use, and
        safeguard your information when you use our website <strong>https://pantheon25.com</strong>.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Information We Collect</h2>
      <p className="mb-4">
        We only collect information necessary for providing our services. Currently,
        we collect the following information via Google login:
      </p>
      <ul className="list-disc ml-6 mb-4">
        <li>Name</li>
        <li>Email address</li>
        <li>Profile image</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-4">How We Use Your Information</h2>
      <p className="mb-4">
        The information we collect is used solely for the purpose of identifying
        users and providing access to our techfest website features. We do not
        sell, trade, or share your information with third parties.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Data Security</h2>
      <p className="mb-4">
        We implement reasonable security measures to protect your data. However,
        no method of transmission over the internet is 100% secure.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Your Rights</h2>
      <p className="mb-4">
        You can request deletion of your data at any time by contacting us via
        email at <a href="mailto:support@pantheon25.com" className="text-blue-600 underline">team@pantheon25.com</a>.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Changes to This Policy</h2>
      <p className="mb-4">
        We may update this Privacy Policy from time to time. Updates will be posted
        on this page.
      </p>

      <p className="mt-6">Last updated: August 22, 2025</p>
    </main>
  );
};

export default PrivacyPolicyPage;
