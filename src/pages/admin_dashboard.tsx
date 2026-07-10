import React from 'react';
import Head from 'next/head';
import Script from 'next/script';
import AdminDashboardSection__structures1 from '../components/__structures/AdminDashboardSection__structures1';
import AdminDashboardSection__structures2 from '../components/__structures/AdminDashboardSection__structures2';

const AdminDashboard: React.FC = () => {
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
      <AdminDashboardSection__structures1 />
      <AdminDashboardSection__structures2 />
    </>
  );
};

export default AdminDashboard;

