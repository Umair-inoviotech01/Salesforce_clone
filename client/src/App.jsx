import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Agentforce from './pages/Agentforce.jsx';
import Sales from './pages/Sales.jsx';
import Service from './pages/Service.jsx';
import Marketing from './pages/Marketing.jsx';
import Commerce from './pages/Commerce.jsx';
import Revenue from './pages/Revenue.jsx';
import FieldService from './pages/FieldService.jsx';
import EmployeeService from './pages/EmployeeService.jsx';
import Data360 from './pages/Data360.jsx';
import Tableau from './pages/Tableau.jsx';
import Slack from './pages/Slack.jsx';
import Platform from './pages/Platform.jsx';
import Pricing from './pages/Pricing.jsx';
import Contact from './pages/Contact.jsx';
import CustomerStories from './pages/CustomerStories.jsx';
import Industries from './pages/Industries.jsx';
import Automotive from './pages/Automotive.jsx';
import Events from './pages/Events.jsx';
import SmallBusiness from './pages/SmallBusiness.jsx';
import CRM from './pages/CRM.jsx';
import NetZero from './pages/NetZero.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/agentforce" element={<Agentforce />} />
          <Route path="products/sales" element={<Sales />} />
          <Route path="products/service" element={<Service />} />
          <Route path="products/marketing" element={<Marketing />} />
          <Route path="products/commerce" element={<Commerce />} />
          <Route path="products/revenue-management" element={<Revenue />} />
          <Route path="products/field-service" element={<FieldService />} />
          <Route path="products/it-hr-service" element={<EmployeeService />} />
          <Route path="products/data" element={<Data360 />} />
          <Route path="products/analytics" element={<Tableau />} />
          <Route path="products/slack" element={<Slack />} />
          <Route path="products/platform" element={<Platform />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="contact" element={<Contact />} />
          <Route path="customer-stories" element={<CustomerStories />} />
          <Route path="industries" element={<Industries />} />
          <Route path="industries/automotive" element={<Automotive />} />
          <Route path="events" element={<Events />} />
          <Route path="small-business" element={<SmallBusiness />} />
          <Route path="crm" element={<CRM />} />
          <Route path="net-zero" element={<NetZero />} />
          <Route path="preview/*" element={<PlaceholderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
