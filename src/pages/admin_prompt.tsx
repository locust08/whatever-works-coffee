import React from 'react';
import Head from 'next/head';
import Script from 'next/script';
import AdminPromptSection__structures1 from '../components/__structures/AdminPromptSection__structures1';

const AdminPrompt: React.FC = () => {
  return (
    <>
      <Head>
        <title></title>
        <link
          rel='icon'
          type='image/png'
          sizes='32x32'
          href='/shuffle-for-bootstrap.png'
        />
      </Head>
      <AdminPromptSection__structures1 />
    </>
  );
};

export default AdminPrompt;

