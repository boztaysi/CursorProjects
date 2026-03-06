import React from "react";
import Layout from "../components/Layout";
import ThesisManagement from "../components/ThesisManagement";

const TezlerPage: React.FC = () => {
  return (
    <Layout selectedMenu="tezler">
      <ThesisManagement />
    </Layout>
  );
};

export default TezlerPage;
