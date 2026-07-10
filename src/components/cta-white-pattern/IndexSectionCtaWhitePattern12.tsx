import React from 'react';

const whatsappLink =
    'https://wa.me/601170073191?text=Hi%20Whatever%20Works%20Coffee%2C%20I%20want%20to%20ask%20about%20your%20menu.';

const IndexSectionCtaWhitePattern12: React.FC = () => {
    return (
        <section className="md:py-32 px-6 pt-10 pb-16" style={{backgroundImage: 'url("flex-ui-assets/elements/pattern-white.svg")', backgroundPosition: 'center'}}>
  <div className="container px-4 mx-auto">
    <div className="flex flex-wrap items-center -mx-4">
      <div className="w-full md:w-1/2 px-4 mb-14 md:mb-0">
        <div className="max-w-md">
          <h2 className="mb-4 md:text-4xl font-heading font-bold px-4 md:text-5xl text-2xl">Need help with your order?</h2>
          <p className="md:text-xl font-heading font-medium text-coolGray-500 text-sm">Ask us about today’s menu, cake availability, takeaway, delivery or booking enquiries.</p>
        </div>
      </div>
      <div className="w-full md:w-1/2 px-4">
        <div className="flex flex-wrap items-center md:justify-end">
          <a className="inline-flex items-center justify-center px-7 py-3 w-full md:w-auto mb-2 md:mb-0 md:mr-4 text-lg leading-7 font-medium focus:ring-2 focus:ring-opacity-50 border border-transparent shadow-sm text-white focus:ring-[#123C7C] rounded-full bg-[#1E4E8C] hover:bg-[#123C7C]" href={whatsappLink}>WhatsApp Us</a>
          <a className="inline-flex items-center justify-center px-7 py-3 w-full md:w-auto text-lg leading-7 bg-white font-medium focus:ring-2 focus:ring-opacity-50 border border shadow-sm rounded-full focus:ring-[#123C7C] text-[#1E4E8C] border-[#1E4E8C] hover:bg-[#F8F3EC]" href="#">View Menu</a>
        </div>
      </div>
    </div>
  </div>
</section>


    );
};

export default IndexSectionCtaWhitePattern12;
