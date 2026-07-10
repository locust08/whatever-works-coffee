import React from 'react';

const whatsappLink =
    'https://wa.me/601170073191?text=Hi%20Whatever%20Works%20Coffee%2C%20I%20want%20to%20ask%20about%20your%20menu.';

const AdminPromptSection__structures1: React.FC = () => {
    return (
        <div className="flex flex-wrap -mx-4 -mb-4 md:mb-0">
  <div className="w-full md:w-1/3 px-4 mb-4 md:mb-0">
    <p className="mb-4 text-base">Home</p>
    <p className="mb-4 text-base">Chatbot Setup</p>
    <p className="mb-4 text-base">Product Images</p>
    <p className="mb-4 text-base">Q&amp;A</p>
    <p className="mb-4 text-base">Try Me</p>
    <p className="mb-4 text-base">Publish</p>
    <p className="mb-4 text-base">Settings</p>
  </div>
  <div className="w-full md:w-1/3 px-4 mb-4 md:mb-0">
    <h3 className="mb-4 text-xl md:text-3xl leading-tight text-darkCoolGray-900 font-bold tracking-tighter">New Chatbot Prompt</h3>
    <p className="mb-4 text-base">Draft</p>
    <div className="mb-6"><label className="block mb-2 text-coolGray-800 font-medium" htmlFor="prompt-instruction">Prompt</label><textarea className="w-full py-3 px-4 text-coolGray-500 leading-tight placeholder-coolGray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 border border-coolGray-200 rounded-lg shadow-xs" name="prompt-instruction" rows={3} placeholder="Describe how your chatbot should reply to customers, including tone, product details, delivery, booking, and payment." id="prompt-instruction" defaultValue={""} /></div>
    <a className="inline-block py-3 px-7 w-full md:w-auto text-lg leading-7 text-green-50 bg-green-500 hover:bg-green-600 font-medium text-center focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 border border-transparent rounded-md shadow-sm" href="#">Generate Prompt</a>
    <a className="inline-block py-3 px-7 w-full md:w-auto text-lg leading-7 text-green-50 bg-green-500 hover:bg-green-600 font-medium text-center focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 border border-transparent rounded-md shadow-sm" href="#">Save Draft</a>
    <h3 className="mb-4 text-xl md:text-3xl leading-tight text-darkCoolGray-900 font-bold tracking-tighter">Prompt Version</h3>
    <p className="mb-4 text-base">Current version: V1 Draft</p>
    <p className="mb-4 text-base">Prompt updates today: 0 / 25</p>
    <h3 className="mb-4 text-xl md:text-3xl leading-tight text-darkCoolGray-900 font-bold tracking-tighter">Publish</h3>
    <p className="mb-4 text-base">When the chatbot is ready, publish it so customers can try it through WhatsApp.</p>
    <a className="inline-block py-3 px-7 w-full md:w-auto text-lg leading-7 text-green-50 bg-green-500 hover:bg-green-600 font-medium text-center focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 border border-transparent rounded-md shadow-sm" href={whatsappLink}>Publish to WhatsApp</a>
    <p className="mb-4 text-base">System managed: Model and API key are handled automatically.</p>
    <h3 className="mb-4 text-xl md:text-3xl leading-tight text-darkCoolGray-900 font-bold tracking-tighter">Knowledge Sources</h3>
    <p className="mb-4 text-base">Product images uploaded: 0</p>
    <p className="mb-4 text-base">Q&amp;A answers completed: 0 / 5</p>
  </div>
  <div className="w-full md:w-1/3 px-4 mb-4 md:mb-0">
    <h3 className="mb-4 text-xl md:text-3xl leading-tight text-darkCoolGray-900 font-bold tracking-tighter">Try your chatbot</h3>
    <p className="mb-4 text-base">Your test conversation will appear here.</p>
    <div className="mb-6"><label className="block mb-2 text-coolGray-800 font-medium" htmlFor="customer-question">Ask something as a customer...</label><textarea className="w-full py-3 px-4 text-coolGray-500 leading-tight placeholder-coolGray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 border border-coolGray-200 rounded-lg shadow-xs" name="customer-question" rows={3} placeholder="Write something..." id="customer-question" defaultValue={""} /></div>
    <a className="inline-block py-3 px-7 w-full md:w-auto text-lg leading-7 text-green-50 bg-green-500 hover:bg-green-600 font-medium text-center focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 border border-transparent rounded-md shadow-sm" href="#">Test</a>
    <h3 className="mb-4 text-xl md:text-3xl leading-tight text-darkCoolGray-900 font-bold tracking-tighter">Feedback</h3>
    <div className="mb-6"><label className="block mb-2 text-coolGray-800 font-medium" htmlFor="feedback-improve">What should the chatbot improve?</label><textarea className="w-full py-3 px-4 text-coolGray-500 leading-tight placeholder-coolGray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 border border-coolGray-200 rounded-lg shadow-xs" name="feedback-improve" rows={3} placeholder="Example: The reply is too robotic. Make it shorter and more friendly." id="feedback-improve" defaultValue={""} /></div>
    <a className="inline-block py-3 px-7 w-full md:w-auto text-lg leading-7 text-green-50 bg-green-500 hover:bg-green-600 font-medium text-center focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 border border-transparent rounded-md shadow-sm" href="#">Improve Prompt</a>
  </div>
</div>


    );
};

export default AdminPromptSection__structures1;
