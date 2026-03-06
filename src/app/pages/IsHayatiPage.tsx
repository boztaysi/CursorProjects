import React from "react";
import Layout from "../components/Layout";
import WorkHistoryManagement from "../components/WorkHistoryManagement";

const IsHayatiPage: React.FC = () => {
  return (
    <Layout selectedMenu="is-deneyimi">
      <WorkHistoryManagement />
    </Layout>
  );
};

export default IsHayatiPage;
