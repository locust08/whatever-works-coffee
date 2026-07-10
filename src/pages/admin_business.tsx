import React from 'react';
import Head from 'next/head';
import Script from 'next/script';
import AdminBusinessSection__elements1 from '../components/__elements/AdminBusinessSection__elements1';
import AdminBusinessSection__elements2 from '../components/__elements/AdminBusinessSection__elements2';
import AdminBusinessSection__forms3 from '../components/__forms/AdminBusinessSection__forms3';

const AdminBusiness: React.FC = () => {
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
      <AdminBusinessSection__elements1 />
      <AdminBusinessSection__elements2 />
      <AdminBusinessSection__forms3 />
    </>
  );
};

export default AdminBusiness;

