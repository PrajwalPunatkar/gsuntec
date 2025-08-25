import React, { useState }  from 'react';
import "./sidebar.css";
import { IoSpeedometerSharp } from "react-icons/io5";
import { BsBarChartLine } from "react-icons/bs";
import { TfiArrowsVertical, TfiFile, TfiIdBadge } from "react-icons/tfi";
import { CiWallet } from "react-icons/ci";
import { TfiTruck } from "react-icons/tfi";
import { TfiPackage } from "react-icons/tfi";
import { LuLayoutGrid } from "react-icons/lu";
import { RiArrowDropDownLine } from "react-icons/ri";
import { TfiEmail } from "react-icons/tfi";
import { CiUser } from "react-icons/ci";
import { IoIosList } from "react-icons/io";
import { BsBriefcase } from "react-icons/bs";
import { TfiWrite } from "react-icons/tfi";
import { CiReceipt } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { TfiStatsUp } from "react-icons/tfi";
import { CgArrowsExchangeAltV } from "react-icons/cg";
import { MdCreditCard } from "react-icons/md";
import { CiWavePulse1 } from "react-icons/ci";
import { IoIosInformation } from "react-icons/io";
import { CiMap } from "react-icons/ci";
import { AiOutlineDashboard } from "react-icons/ai";
import { CiFileOn } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import { PiPencilRuler } from "react-icons/pi";
import { TfiWand } from "react-icons/tfi";
import { TfiLayersAlt } from "react-icons/tfi";
import { TfiDirectionAlt } from "react-icons/tfi";
import { useNavigate } from 'react-router';


const Sidebar = () => {
    const [isSalesOpen, setIsSalesOpen] = useState(false);
    const [isHROpen, setIsHROpen] = useState(false);
    const [isAccountsOpen, setIsAccountsOpen] = useState(false);
    const [isVendorOpen, setIsVendorOpen] = useState(false);
    const [isDriverOpen, setIsDriverOpen] = useState(false);
    const [isAssetOpen, setIsAssetOpen] = useState(false);
    const [isTransportOpen, setIsTransportOpen] = useState(false);
    const [isMasterOpen, setIsMasterOpen] = useState(false);
    const [isReportOpen, setIsReportOpen] = useState(false);

   
    const navigate= useNavigate();
  return (
    <div className="bg-light text-white vh-100 p-3" style={{ width: '320px' }}>
    
      <h4 className="text-center mb-4">
      <img width='200px' src='../crm.png'/></h4>
      <ul className="nav flex-column">
        <li className=" mb-2">
          <a className="nav-link fw-bold bg-custom-blue" href="#">
         <span  className='icon-spacing'><IoSpeedometerSharp /></span> 
          Dashboard</a>
        </li>
        
       
{/* Sales and Marketing */}

        <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li >
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsSalesOpen(!isSalesOpen)}
        >
          <span>
            <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><BsBarChartLine /></span></i> 
      Master
          </span>
         
          <span className={isSalesOpen ? 'rotate-down' : 'rotate-right'}
          
>
      <RiArrowDropDownLine />
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isSalesOpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item text-sm">
          
              <a className="nav-link " href="/Master/EnquiryList">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><TfiEmail /></span></i> 
              Enquiry List</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Master/Banner">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><CiUser /></span></i> 
              Banner</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Master/Products">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><IoIosList /></span></i> 
              Products</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Master/SubProducts">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><IoIosList /></span></i> 
              Sub Products</a>
            </li>
          </ul>
        )}
      </li>
    </ul>
   
     
        {/* Human Resource */}

        <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li >
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsHROpen(!isHROpen)}
        >
          <span>
            <i className="fa-solid fa-gauge me-2 icon-spacing">  <span><TfiIdBadge/></span></i> 
           
           
        Location
          </span>
          <span className={isHROpen ? 'rotate-down' : 'rotate-right'} >
            <RiArrowDropDownLine/>
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isHROpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item">
              <a className="nav-link" href="/Location/Address">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><BsBriefcase/></span></i> 
              Address</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/HR/OnboardingForm">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><TfiWrite /></span></i> 
              Onboarding Form</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/HR/EmployeeTable">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><CiUser /></span></i> 
              Employee</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/HR/AddClaimForm">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><CiReceipt /></span></i> 
              Employee Claim</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/HR/EmployeeAttendance">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><SlCalender /></span></i> 
              Employee Attendance</a>
            </li>
          </ul>
        )}
      </li>
    </ul>

    {/* Accounts */}
    <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li>
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsAccountsOpen(!isAccountsOpen)}
        >
          <span>
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><CiWallet/></span></i> 
           
           Services
          </span>
          <span className={isAccountsOpen ? 'rotate-down' : 'rotate-right'}>
            <RiArrowDropDownLine />
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isAccountsOpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Accounts/AddLedger">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><CiReceipt /></span></i> 
              Add Ledger</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Accounts/JournalEntries">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><CiReceipt /></span></i> 
              Journal Enteries</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Accounts/LedgerList">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><CiReceipt /></span></i> 
              Ledger List</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Accounts/InvoiceAccount">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><CiReceipt /></span></i> 
              Invoice Account</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Accounts/PurchaseOrder">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><TfiStatsUp/></span></i> 
              Purchase Order</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Accounts/ProfitLossAccount">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><SlCalender /></span></i> 
              Profit/Loss Account</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Accounts/CashflowStatemement">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><CgArrowsExchangeAltV /></span></i> 
              Cashflow Statement</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Accounts/Capital">
              <i className=" fa-solid fa-gauge me-2 icon-spacing"> <span ><MdCreditCard /></span></i> 
              Capital</a>
            </li>
          </ul>
        )}
      </li>
    </ul>

    {/* Vendors */}
    <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li>
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsVendorOpen(!isVendorOpen)}
        >
          <span>
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><TfiTruck/></span></i> 
           
          Products
          </span>
          <span className={isVendorOpen ? 'rotate-down' : 'rotate-right'}>
            <RiArrowDropDownLine />
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isVendorOpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Vendor/VendorList">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><IoIosList/></span></i> 
            Vendor List</a>
            </li>
        
          </ul>
        )}
      </li>
    </ul>

    {/* Drivers */}
    <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li>
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsDriverOpen(!isDriverOpen)}
        >
          <span>
            <i className="fa-solid fa-gauge me-2 icon-spacing"><span><TfiTruck/></span></i> 
            
       Case Study
          </span>
          <span className={isDriverOpen ? 'rotate-down' : 'rotate-right'}>
            <RiArrowDropDownLine />
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isDriverOpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item text-sm">
              <a className="nav-link" href="/Drivers/DriverList">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><IoIosList/></span></i> 
            Driver List</a>
            </li>
        
          </ul>
        )}
      </li>
    </ul>
    {/*Asset Management  */}
        
    <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li >
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsAssetOpen(!isAssetOpen)}
        >
          <span>
            <i className="fa-solid fa-gauge me-2"> <span><TfiPackage/></span></i> 
           
            Blogs 
          </span>
          <span className={isAssetOpen ? 'rotate-down' : 'rotate-right'}>
            <RiArrowDropDownLine />
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isAssetOpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item text-sm icon-spacing">
              <a className="nav-link " href="/AssetManagement/Assets">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><CiWavePulse1/></span></i> 
            Assets</a>
            </li>
            <li className="nav-item text-sm">
              <a className="nav-link " href="/AssetManagement/AssetTracking">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><IoIosInformation/></span></i> 
            Assets Tracking</a>
            </li>
            <li className="nav-item text-sm">
              <a className="nav-link " href="/AssetManagement/IncomingOutgingStock">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><TfiArrowsVertical/></span></i> 
            Incoming/Outgoing Stocks</a>
            </li>
           
          </ul>
        )}
      </li>
    </ul>

        {/* Transports */}
        <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li >
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsTransportOpen(!isTransportOpen)}
        >
          <span>
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><TfiTruck/></span></i> 
           
            Career
          </span>
          <span className={isTransportOpen ? 'rotate-down' : 'rotate-right'}>
            <RiArrowDropDownLine />
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isTransportOpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Transports/TransportList">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><CiMap/></span></i> 
            Transport List</a>
            </li>
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Transports/AverageDelievery">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><AiOutlineDashboard/></span></i> 
            Average Delievery</a>
            </li>
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Transports/DelieveryChallan">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><CiFileOn/></span></i> 
            Delievery Challan</a>
            </li>
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Transports/Maintainence">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><TfiReload/></span></i> 
            Maintainence</a>
            </li>
           
          </ul>
        )}
      </li>
    </ul>
       
       {/* Master */}
       <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li>
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsMasterOpen(!isMasterOpen)}
        >
          <span>
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><LuLayoutGrid/></span></i> 
           
            Contact Us
          </span>
          <span className={isMasterOpen ? 'rotate-down' : 'rotate-right'}>
            <RiArrowDropDownLine />
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isMasterOpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Master/Category">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><PiPencilRuler/></span></i> 
            Category</a>
            </li>
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Master/SubCategory">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><PiPencilRuler/></span></i> 
            Sub Category</a>
            </li>
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Master/Services">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><TfiWand/></span></i> 
            Services</a>
            </li>
            {/* <li className="nav-item text-sm">
              <a className="nav-link " href="#">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><TfiLayersAlt/></span></i> 
            Sub Services</a>
            </li> */}
            <li className="nav-item text-sm">
              <a className="nav-link " href="/Master/Position">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><TfiDirectionAlt/></span></i> 
            Position</a>
            </li>
           
          </ul>
        )}
      </li>
    </ul>
       
        
        {/* Report */}
        <ul className="nav flex-column">
      {/* Dropdown Menu Item */}
      <li >
        <button
          className="nav-link fw-bold d-flex justify-content-between align-items-center w-100 bg-transparent border-0 "
          onClick={() => setIsReportOpen(!isReportOpen)}
        >
          <span>
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><BsBarChartLine/></span></i> 
           
            Report
          </span>
          <span className={isReportOpen ? 'rotate-down' : 'rotate-right'}>
            <RiArrowDropDownLine />
          </span>
        </button>

        {/* Submenu - Conditionally Rendered */}
        {isReportOpen && (
          <ul className="nav flex-column ps-4">
            <li className="nav-item text-sm">
              <a className="nav-link " href="#">
            <i className="fa-solid fa-gauge me-2 icon-spacing"> <span><TfiFile/></span></i> 
            Reports</a>
            </li>
        
          </ul>
        )}
      </li>
    </ul>
      </ul>
    </div>
  );
};

export default Sidebar;

