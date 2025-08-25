// import logo from './logo.svg';
import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Sidebar from './sidebar';
import { Routes,Route, BrowserRouter } from 'react-router-dom';
import Banner from './Master/Banner';
import { EditScholInfo } from './Master/updatebanner.js';
import { BannerAdd } from './Master/Addbannerform.js';
import  { ProductsPanel, EditProductInfo, ProductAdd } from './Master/Products.js';
import {SubProductsPanel} from './Master/Subproducts.js';
import {Address} from './Location/Address.js';

function App() {
  return (
    <BrowserRouter>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          
          <div className="layout-container" style={{ width: '20%', backgroundColor: '#2c3e50' }}>
            <Sidebar />
          </div>
          
          <div className="main-content" style={{ flex: 1, padding: '20px', width:'80%', marginLeft:'20px',  }}>
            <Routes>
              <Route path="/Master/Banner" element={<Banner />} />
              <Route path="/Master/Addbannerform" element={<BannerAdd />} />
              <Route path="/update-banner/:id" element={<EditScholInfo />} />

              <Route path="/Master/Products" element={<ProductsPanel />} />
              <Route path="/Master/Products" element={<ProductAdd />} />
              <Route path="/update-Product/:id" element={<EditProductInfo />} />

              <Route path="/Master/SubProducts" element={<SubProductsPanel />} />

              <Route path="/Location/Address" element={<Address />} />

            </Routes>
          </div>

        </div>
      </BrowserRouter>
  );
}
export default App;
