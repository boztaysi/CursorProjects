import React from "react";
import Layout from "../components/Layout";
import PublicationManagement from "../components/PublicationManagement";

const YayinlarPage: React.FC = () => {
  return (
    <Layout selectedMenu="yayinlar">
      <PublicationManagement />
    </Layout>
  );
};

export default YayinlarPage;
