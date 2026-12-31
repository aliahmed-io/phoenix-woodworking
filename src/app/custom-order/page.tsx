import type { Metadata } from 'next';
import { CustomPenInquiryForm } from '@/components/CustomPenInquiryForm';

export const metadata: Metadata = {
  title: 'Custom Pen Inquiry',
  description:
    'Design your own handcrafted pen: choose wood or antler blank, hardware plating, CA or oil finish, laser engraving, and gift presentation.',
};

export default function CustomOrderPage() {
  return (
    <section className="bg-white py-12 lg:py-[72px]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-10 text-center">
          <h1 className="text-[31px] font-bold leading-tight text-[#1b1b1b] md:text-[36px] xl:text-[42px]">
            Custom Pen Inquiry
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl text-[16px] text-[#5e5e5e]">
            Every pen is individually turned by Chuck Marino in Burgaw, North Carolina. Select your
            preferred wood, finish, and gift presentation below and we will follow up with blank
            availability, proof approval, and final pricing.
          </p>
        </div>

        <CustomPenInquiryForm />
      </div>
    </section>
  );
}
