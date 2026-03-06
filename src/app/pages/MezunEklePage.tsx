import React from "react";
import Layout from "../components/Layout";
import GraduateManagement from "../components/GraduateManagement";

const MezunEklePage: React.FC = () => {
  return (
    <Layout selectedMenu="mezun-ekle">
      <GraduateManagement />
    </Layout>
  );
};

export default MezunEklePage;
