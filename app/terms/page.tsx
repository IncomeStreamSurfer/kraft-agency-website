export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-lg">
        <p className="text-gray-600 mb-6">Last updated: {new Date().toLocaleDateString()}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
          <p className="text-gray-700">
            By accessing and using the Kraft Agency website and services, you agree to be bound by these
            Terms of Service and all applicable laws and regulations.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Services</h2>
          <p className="text-gray-700">
            Kraft Agency provides digital marketing services including SEO, web development, content marketing,
            and related services. Service details, deliverables, and timelines will be specified in individual
            service agreements or proposals.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Payment Terms</h2>
          <p className="text-gray-700 mb-4">Payment terms will be specified in your service agreement. Generally:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Invoices are due within 30 days unless otherwise specified</li>
            <li>Late payments may incur interest charges</li>
            <li>Services may be suspended for non-payment</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
          <p className="text-gray-700">
            Upon full payment, you will own the rights to deliverables created specifically for your project.
            Kraft Agency retains rights to general methodologies, tools, and pre-existing materials.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
          <p className="text-gray-700">
            Kraft Agency will not be liable for any indirect, incidental, special, or consequential damages
            arising from the use of our services. Our total liability will not exceed the amount paid for
            the specific service in question.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Termination</h2>
          <p className="text-gray-700">
            Either party may terminate services with written notice as specified in the service agreement.
            You will be responsible for payment for all work completed up to the termination date.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
          <p className="text-gray-700">
            These terms are governed by the laws of Ireland. Any disputes will be resolved in the courts
            of Ireland.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Contact</h2>
          <p className="text-gray-700">
            For questions about these Terms of Service, contact us at:
            <br />
            Email: hello@kraftagency.ie
            <br />
            Phone: +353 89 123 4567
          </p>
        </section>
      </div>
    </main>
  );
}
