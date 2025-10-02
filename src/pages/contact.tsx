import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <MaxWidthWrapper classNames="max-w-4xl mx-auto px-4 mt-28 mb-10">
      <h2 className="text-3xl font-bold mb-2">Let’s Connect</h2>
      <p className="text-gray-600 mb-8">
        Have questions, business inquiries, or want to discuss a custom order?
        We’d love to hear from you.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="space-y-4 text-gray-700">
          <div>
            <h4 className="font-semibold">📍 Address</h4>
            <p>312 W 2nd StUnit A1113 Casper, WY 82601</p>
          </div>
          <div>
            <h4 className="font-semibold">📞 Phone</h4>
            <p>+1 (587) 724-3777</p>
          </div>
          <div>
            <h4 className="font-semibold">📧 Email</h4>
            <p>contact@yourbusiness.com</p>
          </div>
          <div>
            <h4 className="font-semibold">🕒 Working Hours</h4>
            <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="tel"
            placeholder="Phone Number (optional)"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            rows={4}
            placeholder="Your Message"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <Button type="submit">Send Message</Button>
        </form>
      </div>
    </MaxWidthWrapper>
  );
};
export default Contact;
